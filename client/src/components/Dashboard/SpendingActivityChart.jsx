import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const SpendingActivityChart = ({ transactions }) => {
  // Process transactions to create daily spending data
  const getDailySpending = () => {
    if (!transactions || transactions.length === 0) {
      // Return sample data for empty state
      return Array.from({ length: 31 }, (_, i) => ({
        date: `Dec ${i + 1}`,
        amount: 0,
      }));
    }

    const dailyData = {};
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    // Get all days of current month
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    for (let i = 1; i <= daysInMonth; i++) {
      const dateKey = `Dec ${i}`;
      dailyData[dateKey] = 0;
    }

    // Aggregate spending by day
    transactions.forEach((transaction) => {
      // Only count expenses (type === 'expense' or amount < 0)
      if (transaction.type === "expense" || transaction.amount < 0) {
        const date = new Date(transaction.date);
        if (
          date.getMonth() === currentMonth &&
          date.getFullYear() === currentYear
        ) {
          const day = date.getDate();
          const dateKey = `Dec ${day}`;
          dailyData[dateKey] += Math.abs(transaction.amount);
        }
      }
    });

    // Convert to array format
    return Object.entries(dailyData).map(([date, amount]) => ({
      date,
      amount: parseFloat(amount.toFixed(2)),
    }));
  };

  const data = getDailySpending();

  return (
    <div style={styles.container}>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e5e7eb"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            interval={1}
          />
          <YAxis
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              padding: "8px 12px",
            }}
            formatter={(value) => [`$${value}`, "Spent"]}
            labelStyle={{ color: "#1a1a2e", fontWeight: "600" }}
          />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#1e3c72"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6, fill: "#1e3c72" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

const styles = {
  container: {
    width: "100%",
    height: "250px",
  },
};

export default SpendingActivityChart;
