import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../utils/api";
import Layout from "../components/Layout/Layout";
import CategoryChart from "../components/Dashboard/CategoryChart";
import BudgetAlerts from "../components/Dashboard/BudgetAlerts";
import AiInsights from "../components/Dashboard/AiInsights";
import SpendingActivityChart from "../components/Dashboard/SpendingActivityChart";

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [budget, setBudget] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const currentDate = new Date();
      const month = currentDate.getMonth() + 1;
      const year = currentDate.getFullYear();

      // Fetch spending summary
      const summaryRes = await API.get(
        `/transactions/summary?month=${month}&year=${year}`
      );
      setSummary(summaryRes.data);

      // Fetch all transactions for current month
      const transactionsRes = await API.get(
        `/transactions?month=${month}&year=${year}`
      );
      setTransactions(transactionsRes.data);

      // Fetch budget
      try {
        const budgetRes = await API.get(`/budgets?month=${month}&year=${year}`);
        setBudget(budgetRes.data);
      } catch (err) {
        console.log("No budget found");
      }

      // Fetch AI analysis
      try {
        const aiRes = await API.get(`/ai/analysis?month=${month}&year=${year}`);
        setAiAnalysis(aiRes.data);
      } catch (err) {
        console.log("No AI analysis found");
      }

      setLoading(false);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setLoading(false);
    }
  };

  const generateAiAnalysis = async () => {
    try {
      const currentDate = new Date();
      const month = currentDate.getMonth() + 1;
      const year = currentDate.getFullYear();

      const { data } = await API.post("/ai/analyze", { month, year });
      setAiAnalysis(data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to generate AI analysis");
    }
  };

  if (loading) {
    return (
      <Layout>
        <div style={styles.loading}>Loading...</div>
      </Layout>
    );
  }

  const totalSpent = summary?.totalSpending || 0;
  const totalIncome = summary?.totalIncome || 0;
  const savings = totalIncome - totalSpent;
  const budgetUsedPercentage = budget?.totalBudget
    ? ((totalSpent / budget.totalBudget) * 100).toFixed(0)
    : 0;

  return (
    <Layout>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.welcomeTitle}>Welcome back, User</h1>
          <p style={styles.welcomeSubtitle}>
            Here's your financial overview for this month
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statHeader}>
            <span style={styles.statLabel}>Total Spent</span>
            <span style={styles.statIcon}>📉</span>
          </div>
          <div style={styles.statValue}>${totalSpent.toFixed(2)}</div>
          <div style={styles.statSubtext}>This month</div>
          <div style={styles.statChange}>+12% vs last month</div>
        </div>

        <div style={{ ...styles.statCard, ...styles.statCardDark }}>
          <div style={styles.statHeader}>
            <span style={styles.statLabel}>Total Income</span>
            <span style={styles.statIcon}>💵</span>
          </div>
          <div style={styles.statValue}>${totalIncome.toFixed(2)}</div>
          <div style={styles.statSubtext}>This month</div>
        </div>

        <div style={{ ...styles.statCard, ...styles.statCardGreen }}>
          <div style={styles.statHeader}>
            <span style={styles.statLabel}>Savings</span>
            <span style={styles.statIcon}>🐷</span>
          </div>
          <div style={styles.statValue}>${savings.toFixed(2)}</div>
          <div style={styles.statSubtext}>Keep it up!</div>
        </div>

        <div style={styles.statCard}>
          <div style={styles.statHeader}>
            <span style={styles.statLabel}>Budget Used</span>
            <span style={styles.statIcon}>💳</span>
          </div>
          <div style={styles.statValue}>{budgetUsedPercentage}%</div>
          <div style={styles.statSubtext}>
            ${budget?.totalBudget || 3000} total budget
          </div>
        </div>
      </div>

      {/* Charts and Insights Row */}
      <div style={styles.chartsRow}>
        <div style={styles.chartSection}>
          <div style={styles.spendingActivityCard}>
            <h2 style={styles.cardTitle}>Spending Activity</h2>
            <SpendingActivityChart transactions={transactions} />
          </div>

          <div style={styles.twoColumnGrid}>
            <CategoryChart categoryTotals={summary?.categoryTotals} />
            <BudgetAlerts budget={budget} />
          </div>
        </div>

        <div style={styles.rightPanel}>
          <AiInsights analysis={aiAnalysis} onGenerate={generateAiAnalysis} />

          <div style={styles.recentTransactionsCard}>
            <div style={styles.cardHeader}>
              <h2 style={styles.cardTitle}>Recent Transactions</h2>
              <Link to="/transactions" style={styles.viewAllLink}>
                View all
              </Link>
            </div>
            <div style={styles.transactionsList}>
              {transactions.slice(0, 5).map((transaction, index) => (
                <div key={index} style={styles.transactionItem}>
                  <div style={styles.transactionIcon}>
                    {getCategoryIcon(transaction.category)}
                  </div>
                  <div style={styles.transactionInfo}>
                    <div style={styles.transactionDesc}>
                      {transaction.description}
                    </div>
                    <div style={styles.transactionMeta}>
                      {transaction.category} •{" "}
                      {new Date(transaction.date).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={styles.transactionAmount}>
                    -{Math.abs(transaction.amount).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

const getCategoryIcon = (category) => {
  const icons = {
    Food: "🍔",
    Transport: "🚗",
    Shopping: "🛍️",
    Entertainment: "🎬",
    Utilities: "💡",
    Rent: "🏠",
    Healthcare: "⚕️",
    Subscriptions: "📱",
  };
  return icons[category] || "💰";
};

const styles = {
  loading: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    fontSize: "18px",
    color: "#6b7280",
  },
  header: {
    marginBottom: "2rem",
  },
  welcomeTitle: {
    fontSize: "clamp(24px, 5vw, 32px)",
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: "0.5rem",
  },
  welcomeSubtitle: {
    fontSize: "clamp(14px, 3vw, 16px)",
    color: "#6b7280",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "1rem",
    marginBottom: "2rem",
  },
  statCard: {
    backgroundColor: "#fff",
    padding: "1.25rem",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },
  statCardDark: {
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    color: "#fff",
  },
  statCardGreen: {
    background: "linear-gradient(135deg, #d4f4dd 0%, #c8f0d4 100%)",
  },
  statHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1rem",
  },
  statLabel: {
    fontSize: "14px",
    fontWeight: "600",
    color: "inherit",
  },
  statIcon: {
    fontSize: "24px",
  },
  statValue: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "0.25rem",
    color: "inherit",
  },
  statSubtext: {
    fontSize: "13px",
    color: "inherit",
    opacity: 0.8,
  },
  statChange: {
    fontSize: "12px",
    color: "#10b981",
    marginTop: "0.5rem",
  },
  chartsRow: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "1.5rem",
  },
  chartSection: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  spendingActivityCard: {
    backgroundColor: "#fff",
    padding: "1.5rem",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },
  cardTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: "1.5rem",
  },
  twoColumnGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "1.5rem",
  },
  rightPanel: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  recentTransactionsCard: {
    backgroundColor: "#fff",
    padding: "1.5rem",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1.5rem",
  },
  viewAllLink: {
    fontSize: "14px",
    color: "#1e3c72",
    textDecoration: "none",
    fontWeight: "600",
  },
  transactionsList: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  transactionItem: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  transactionIcon: {
    width: "40px",
    height: "40px",
    borderRadius: "8px",
    backgroundColor: "#f3f4f6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDesc: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1a1a2e",
    marginBottom: "0.25rem",
  },
  transactionMeta: {
    fontSize: "12px",
    color: "#6b7280",
  },
  transactionAmount: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#1a1a2e",
  },
  loading: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    fontSize: "18px",
    color: "#6b7280",
  },
};

export default Dashboard;
