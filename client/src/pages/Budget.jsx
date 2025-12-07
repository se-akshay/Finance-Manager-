import { useState, useEffect } from "react";
import API from "../utils/api";
import Layout from "../components/Layout/Layout";
import BudgetForm from "../components/Budget/BudgetForm";
import BudgetProgress from "../components/Budget/BudgetProgress";

const Budget = () => {
  const [budget, setBudget] = useState(null);
  const [spending, setSpending] = useState({ total: 0, byCategory: {} });
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    fetchBudgetData();
  }, [selectedMonth, selectedYear]);

  const fetchBudgetData = async () => {
    try {
      // Fetch budget
      try {
        const budgetRes = await API.get(
          `/budgets?month=${selectedMonth}&year=${selectedYear}`
        );
        setBudget(budgetRes.data.budget);
        setSpending(budgetRes.data.spending);
      } catch (err) {
        // No budget exists yet
        setBudget(null);

        // Fetch spending summary
        const summaryRes = await API.get(
          `/transactions/summary?month=${selectedMonth}&year=${selectedYear}`
        );
        setSpending({
          total: summaryRes.data.totalSpending || 0,
          byCategory: summaryRes.data.categoryTotals || {},
        });
      }

      setLoading(false);
    } catch (error) {
      console.error("Error fetching budget data:", error);
      setLoading(false);
    }
  };

  const handleSave = async (formData) => {
    try {
      await API.post("/budgets", formData);
      alert("Budget saved successfully!");
      fetchBudgetData();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save budget");
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="container">Loading...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.pageTitle}>Budget Management</h1>
            <p style={styles.pageSubtitle}>
              Plan and track your spending limits
            </p>
          </div>
        </div>

        <div style={styles.periodCard}>
          <div style={styles.cardHeader}>
            <div style={styles.iconWrapper}>
              <span style={styles.calendarIcon}>📅</span>
            </div>
            <div>
              <h3 style={styles.cardTitle}>Select Period</h3>
              <p style={styles.cardSubtitle}>
                Choose month and year to manage budget
              </p>
            </div>
          </div>

          <div style={styles.selectorRow}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Month</label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                style={styles.input}
              >
                {[...Array(12)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {new Date(2000, i, 1).toLocaleString("default", {
                      month: "long",
                    })}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Year</label>
              <input
                type="number"
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                style={styles.input}
              />
            </div>
          </div>
        </div>

        {budget && <BudgetProgress budget={budget} spending={spending} />}

        <BudgetForm onSave={handleSave} existingBudget={budget} />
      </div>
    </Layout>
  );
};

const styles = {
  container: {
    padding: "clamp(1rem, 3vw, 2rem)",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  header: {
    marginBottom: "1.5rem",
  },
  pageTitle: {
    fontSize: "clamp(1.5rem, 4vw, 2rem)",
    fontWeight: "700",
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "0.5rem",
  },
  pageSubtitle: {
    fontSize: "clamp(0.85rem, 2vw, 0.95rem)",
    color: "#64748b",
    margin: 0,
  },
  periodCard: {
    background: "white",
    borderRadius: "16px",
    padding: "1.75rem",
    boxShadow: "0 4px 12px rgba(30, 60, 114, 0.08)",
    border: "1px solid #e2e8f0",
    marginBottom: "2rem",
  },
  cardHeader: {
    display: "flex",
    alignItems: "flex-start",
    gap: "1rem",
    marginBottom: "1.5rem",
  },
  iconWrapper: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  calendarIcon: {
    fontSize: "1.5rem",
    filter: "brightness(0) invert(1)",
  },
  cardTitle: {
    fontSize: "1.15rem",
    fontWeight: "700",
    color: "#1e293b",
    margin: "0 0 0.25rem 0",
  },
  cardSubtitle: {
    fontSize: "0.85rem",
    color: "#64748b",
    margin: 0,
  },
  selectorRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "1rem",
    maxWidth: "600px",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "0.5rem",
    color: "#475569",
    fontWeight: "600",
    fontSize: "0.9rem",
  },
  input: {
    padding: "0.75rem 1rem",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "0.95rem",
    outline: "none",
    background: "white",
    color: "#475569",
    fontWeight: "500",
    transition: "all 0.2s",
  },
};

export default Budget;
