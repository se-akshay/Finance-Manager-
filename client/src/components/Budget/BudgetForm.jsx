import { useState, useEffect } from "react";

const BudgetForm = ({ onSave, existingBudget }) => {
  const [formData, setFormData] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    totalBudget: "",
    alertThreshold: 80,
    categoryBudgets: {
      Food: "",
      Rent: "",
      Transport: "",
      Shopping: "",
      Subscriptions: "",
      Entertainment: "",
      Healthcare: "",
      Utilities: "",
      Others: "",
    },
  });

  useEffect(() => {
    if (existingBudget) {
      setFormData({
        month: existingBudget.month,
        year: existingBudget.year,
        totalBudget: existingBudget.totalBudget,
        alertThreshold: existingBudget.alertThreshold,
        categoryBudgets: existingBudget.categoryBudgets,
      });
    }
  }, [existingBudget]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave(formData);
  };

  const handleCategoryChange = (category, value) => {
    setFormData({
      ...formData,
      categoryBudgets: {
        ...formData.categoryBudgets,
        [category]: value,
      },
    });
  };

  const categories = [
    "Food",
    "Rent",
    "Transport",
    "Shopping",
    "Subscriptions",
    "Entertainment",
    "Healthcare",
    "Utilities",
    "Others",
  ];

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <div style={styles.iconWrapper}>
          <span style={styles.editIcon}>✏️</span>
        </div>
        <div>
          <h2 style={styles.cardTitle}>
            {existingBudget ? "Update Budget" : "Set Budget"}
          </h2>
          <p style={styles.cardSubtitle}>
            Configure your monthly spending limits
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={styles.formRow}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Month</label>
            <select
              value={formData.month}
              onChange={(e) =>
                setFormData({ ...formData, month: parseInt(e.target.value) })
              }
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
              value={formData.year}
              onChange={(e) =>
                setFormData({ ...formData, year: parseInt(e.target.value) })
              }
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.formRow}>
          <div style={styles.formGroup}>
            <label style={styles.label}>💵 Total Monthly Budget</label>
            <input
              type="number"
              step="0.01"
              value={formData.totalBudget}
              onChange={(e) =>
                setFormData({ ...formData, totalBudget: e.target.value })
              }
              required
              style={styles.input}
              placeholder="Enter amount"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>⚠️ Alert Threshold (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={formData.alertThreshold}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  alertThreshold: parseInt(e.target.value),
                })
              }
              style={styles.input}
              placeholder="80"
            />
          </div>
        </div>

        <div style={styles.divider}></div>
        <h3 style={styles.sectionTitle}>Category Budgets (Optional)</h3>
        <div style={styles.categoryGrid}>
          {categories.map((category) => (
            <div key={category} style={styles.categoryCard}>
              <label style={styles.categoryLabel}>{category}</label>
              <input
                type="number"
                step="0.01"
                value={formData.categoryBudgets[category]}
                onChange={(e) => handleCategoryChange(category, e.target.value)}
                style={styles.categoryInput}
                placeholder="0.00"
              />
            </div>
          ))}
        </div>

        <button type="submit" style={styles.button}>
          {existingBudget ? "✓ Update Budget" : "✓ Save Budget"}
        </button>
      </form>
    </div>
  );
};

const styles = {
  card: {
    background: "white",
    borderRadius: "12px",
    padding: "clamp(1rem, 3vw, 1.75rem)",
    boxShadow: "0 4px 12px rgba(30, 60, 114, 0.08)",
    border: "1px solid #e2e8f0",
  },
  cardHeader: {
    display: "flex",
    alignItems: "flex-start",
    gap: "clamp(0.75rem, 2vw, 1rem)",
    marginBottom: "clamp(1rem, 2vw, 1.5rem)",
  },
  iconWrapper: {
    width: "clamp(40px, 8vw, 48px)",
    height: "clamp(40px, 8vw, 48px)",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  editIcon: {
    fontSize: "clamp(1.2rem, 3vw, 1.5rem)",
    filter: "brightness(0) invert(1)",
  },
  cardTitle: {
    fontSize: "clamp(1rem, 3vw, 1.15rem)",
    fontWeight: "700",
    color: "#1e293b",
    margin: "0 0 0.25rem 0",
  },
  cardSubtitle: {
    fontSize: "clamp(0.75rem, 2vw, 0.85rem)",
    color: "#64748b",
    margin: 0,
  },
  formRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "clamp(0.75rem, 2vw, 1rem)",
    marginBottom: "clamp(1rem, 2vw, 1.25rem)",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "0.5rem",
    color: "#475569",
    fontWeight: "600",
    fontSize: "clamp(0.85rem, 2vw, 0.9rem)",
  },
  input: {
    padding: "0.7rem 0.85rem",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "16px",
    outline: "none",
    background: "white",
    color: "#475569",
    fontWeight: "500",
    transition: "all 0.2s",
    minHeight: "44px",
  },
  divider: {
    height: "1px",
    background: "linear-gradient(90deg, transparent, #e2e8f0, transparent)",
    margin: "1.5rem 0",
  },
  sectionTitle: {
    fontSize: "clamp(1rem, 3vw, 1.1rem)",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "1rem",
  },
  subtitle: {
    color: "#2c3e50",
    marginTop: "1.5rem",
    marginBottom: "1rem",
    borderBottom: "2px solid #3498db",
    paddingBottom: "0.5rem",
  },
  categoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
    gap: "clamp(0.75rem, 2vw, 1rem)",
    marginBottom: "clamp(1rem, 2vw, 1.5rem)",
  },
  categoryCard: {
    display: "flex",
    flexDirection: "column",
    padding: "clamp(0.85rem, 2vw, 1rem)",
    background: "#f8fafc",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
  },
  categoryLabel: {
    marginBottom: "0.5rem",
    color: "#1e293b",
    fontWeight: "600",
    fontSize: "clamp(0.8rem, 2vw, 0.85rem)",
  },
  categoryInput: {
    padding: "0.6rem 0.75rem",
    border: "2px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "16px",
    outline: "none",
    background: "white",
    color: "#475569",
    fontWeight: "500",
    transition: "all 0.2s",
    minHeight: "44px",
  },
  button: {
    width: "100%",
    padding: "0.85rem 1.5rem",
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "clamp(0.9rem, 2vw, 0.95rem)",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "1rem",
    transition: "all 0.3s",
    boxShadow: "0 2px 8px rgba(30, 60, 114, 0.25)",
    minHeight: "44px",
  },
};

export default BudgetForm;
