import { GoogleGenerativeAI } from "@google/generative-ai";
import Transaction from "../models/Transaction.js";
import AIAnalysis from "../models/AiAnalysis.js";

// IMPORTANT FIX:
// 1. We remove the top-level initialization (const genAI = ...)
// 2. We initialize the client inside the function, ensuring process.env is loaded.

const modelName = "gemini-2.5-flash-preview-09-2025";

// @desc    Generate AI analysis for spending
// @route   POST /api/ai/analyze
// @access  Private
export const generateAnalysis = async (req, res) => {
  // --- START: FIX ---
  // Initialize the AI client here to ensure process.env.GEMINI_API_KEY is defined
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: modelName });
  // --- END: FIX ---

  try {
    const { month, year } = req.body;
    const currentDate = new Date();
    const targetMonth = month ? parseInt(month) : currentDate.getMonth() + 1;
    const targetYear = year ? parseInt(year) : currentDate.getFullYear();
    const userId = req.user._id;

    // Get transactions for the month
    const startDate = new Date(targetYear, targetMonth - 1, 1);
    const endDate = new Date(targetYear, targetMonth, 0, 23, 59, 59);

    const transactions = await Transaction.find({
      user: userId,
      type: "expense",
      date: { $gte: startDate, $lte: endDate },
    });

    if (transactions.length === 0) {
      return res
        .status(400)
        .json({ message: "No transactions found for this period" });
    }

    // Calculate spending by category
    const categoryTotals = {};
    let totalSpending = 0;

    transactions.forEach((transaction) => {
      totalSpending += transaction.amount;
      categoryTotals[transaction.category] =
        (categoryTotals[transaction.category] || 0) + transaction.amount;
    });

    // Prepare data for AI
    const topCategories = Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: ((amount / totalSpending) * 100).toFixed(2),
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    // --- Use Structured JSON Output Configuration for Reliability ---
    const prompt = `You are a financial advisor. Analyze the following spending data for ${getMonthName(
      targetMonth
    )} ${targetYear}:

Total Spending: $${totalSpending.toFixed(2)}
Number of Transactions: ${transactions.length}

Spending by Category:
${topCategories
  .map(
    (cat) => `- ${cat.category}: $${cat.amount.toFixed(2)} (${cat.percentage}%)`
  )
  .join("\n")}

Based on this data, provide a detailed analysis in the requested JSON format. Ensure the suggestedMonthlySavingGoal is a realistic number (10-20% of total spending).`;

    const generationConfig = {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          summary: { type: "STRING" },
          topCategories: { type: "STRING" },
          areasToImprove: { type: "ARRAY", items: { type: "STRING" } },
          savingTips: { type: "ARRAY", items: { type: "STRING" } },
          suggestedMonthlySavingGoal: { type: "NUMBER" },
        },
      },
    };

    // Call Gemini API
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: generationConfig,
    });

    const response = await result.response;
    const aiResponseText = response.text();
    let parsedResponse = JSON.parse(aiResponseText);
    // const aiResponseText = result.response.text.trim();
    // let parsedResponse = JSON.parse(aiResponseText);

    // Ensure suggestedMonthlySavingGoal is a number if it came back as a string or null (though structured output prevents this)
    if (typeof parsedResponse.suggestedMonthlySavingGoal !== "number") {
      parsedResponse.suggestedMonthlySavingGoal = Math.round(
        totalSpending * 0.15
      );
    }

    // Save AI analysis to database
    const analysis = await AIAnalysis.create({
      user: userId,
      month: targetMonth,
      year: targetYear,
      summary: parsedResponse.summary || "Analysis generated",
      topCategories: topCategories,
      savingTips: parsedResponse.savingTips || [],
      areasToImprove: parsedResponse.areasToImprove || [],
      suggestedMonthlySavingGoal: parsedResponse.suggestedMonthlySavingGoal,
      totalSpending,
    });

    res.status(201).json(analysis);
  } catch (error) {
    // Handle case where API key is explicitly missing during runtime
    if (!process.env.GEMINI_API_KEY) {
      return res
        .status(500)
        .json({
          message:
            "GEMINI_API_KEY is undefined. Check your .env file and server startup.",
        });
    }

    console.error("AI Analysis Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get AI analysis history
// @route   GET /api/ai/history
// @access  Private
export const getAnalysisHistory = async (req, res) => {
  try {
    const analyses = await AIAnalysis.find({ user: req.user._id })
      .sort({ year: -1, month: -1 })
      .limit(12);

    res.json(analyses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get specific AI analysis
// @route   GET /api/ai/analysis
// @access  Private
export const getAnalysis = async (req, res) => {
  try {
    const { month, year } = req.query;
    const currentDate = new Date();
    const targetMonth = month ? parseInt(month) : currentDate.getMonth() + 1;
    const targetYear = year ? parseInt(year) : currentDate.getFullYear();

    const analysis = await AIAnalysis.findOne({
      user: req.user._id,
      month: targetMonth,
      year: targetYear,
    });

    if (!analysis) {
      return res
        .status(404)
        .json({ message: "No analysis found for this period" });
    }

    res.json(analysis);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Chat with AI about transactions
// @route   POST /api/ai/chat
// @access  Private
export const chatWithAI = async (req, res) => {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: modelName });

  try {
    const { message } = req.body;
    const userId = req.user._id;

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    // Get all user transactions
    const transactions = await Transaction.find({ user: userId }).sort({
      date: -1,
    });

    if (transactions.length === 0) {
      return res.json({
        response:
          "You don't have any transactions yet. Start adding transactions to get insights!",
      });
    }

    // Prepare transaction data for AI
    const transactionSummary = {
      total: transactions.length,
      byMonth: {},
      byCategory: {},
      byType: { income: 0, expense: 0 },
    };

    transactions.forEach((t) => {
      const monthYear = `${getMonthName(
        t.date.getMonth() + 1
      )} ${t.date.getFullYear()}`;

      if (!transactionSummary.byMonth[monthYear]) {
        transactionSummary.byMonth[monthYear] = {
          income: 0,
          expense: 0,
          count: 0,
        };
      }

      transactionSummary.byMonth[monthYear][t.type] += t.amount;
      transactionSummary.byMonth[monthYear].count += 1;

      if (!transactionSummary.byCategory[t.category]) {
        transactionSummary.byCategory[t.category] = 0;
      }
      transactionSummary.byCategory[t.category] += t.amount;

      transactionSummary.byType[t.type] += t.amount;
    });

    const prompt = `You are a financial advisor assistant. A user is asking about their transactions.

User Question: "${message}"

Here is their transaction data:
- Total transactions: ${transactionSummary.total}
- Total income: $${transactionSummary.byType.income.toFixed(2)}
- Total expenses: $${transactionSummary.byType.expense.toFixed(2)}

Monthly breakdown:
${Object.entries(transactionSummary.byMonth)
  .map(
    ([month, data]) =>
      `${month}: ${data.count} transactions, Income: $${data.income.toFixed(
        2
      )}, Expenses: $${data.expense.toFixed(2)}`
  )
  .join("\n")}

Category breakdown:
${Object.entries(transactionSummary.byCategory)
  .map(([cat, amount]) => `${cat}: $${amount.toFixed(2)}`)
  .join("\n")}

Provide a helpful, conversational response to their question. If they ask about a specific month, provide detailed information about that month. Keep the response concise and actionable.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const aiResponse = response.text();

    res.json({ response: aiResponse });
  } catch (error) {
    console.error("AI Chat Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Helper function
function getMonthName(month) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return months[month - 1];
}
