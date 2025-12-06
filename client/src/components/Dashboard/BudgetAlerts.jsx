const BudgetAlerts = ({ budget }) => {
  if (!budget || !budget.budget) {
    return (
      <div style={styles.card}>
        <h2 style={styles.title}>Budget Status</h2>
        <div style={styles.noBudget}>
          <p>No budget set for this month</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (percentage) => {
    if (percentage >= 100) return "#ef4444";
    if (percentage >= 80) return "#f59e0b";
    return "#10b981";
  };

  const getStatusText = (percentage) => {
    if (percentage >= 100) return "Over Budget";
    if (percentage >= 80) return "Warning";
    return "Within Budget";
  };

  const budgetData = budget.budget;
  const spending = budget.spending || { total: 0, byCategory: {} };

  const totalBudget = budgetData.totalBudget || 0;
  const totalSpent = spending.total || 0;
  const percentage =
    totalBudget > 0 ? ((totalSpent / totalBudget) * 100).toFixed(1) : 0;

  // Build category budgets array from the budget data
  const categoryBudgets = [];
  const categoryIcons = {
    Food: "🍔",
    "Food & Dining": "🍔",
    Transport: "🚗",
    Shopping: "🛍️",
    Entertainment: "🎬",
    Utilities: "💡",
    Rent: "🏠",
    Healthcare: "💊",
    Subscriptions: "📱",
    Others: "📦",
  };

  if (budgetData.categoryBudgets) {
    Object.entries(budgetData.categoryBudgets).forEach(
      ([category, budgetAmount]) => {
        if (budgetAmount > 0) {
          categoryBudgets.push({
            category: category,
            spent: spending.byCategory[category] || 0,
            budget: budgetAmount,
            icon: categoryIcons[category] || "📦",
          });
        }
      }
    );
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Budget Status</h2>

      <div style={styles.budgetList}>
        {/* Total Budget */}
        <div style={styles.budgetItem}>
          <div style={styles.budgetHeader}>
            <div style={styles.budgetLabel}>
              <span style={styles.budgetIcon}>💳</span>
              <span>Total Budget</span>
            </div>
            <div style={styles.statusBadge}>
              <span style={styles.statusDot}></span>
              <span style={styles.statusText}>{getStatusText(percentage)}</span>
            </div>
          </div>
          <div style={styles.progressBar}>
            <div
              style={{
                ...styles.progressFill,
                width: `${Math.min(percentage, 100)}%`,
                backgroundColor: getStatusColor(percentage),
              }}
            ></div>
          </div>
          <div style={styles.budgetAmounts}>
            <span style={styles.spent}>${totalSpent.toFixed(2)} spent</span>
            <span style={styles.total}>${totalBudget.toFixed(2)} budget</span>
          </div>
        </div>

        {/* Category Budgets */}
        {categoryBudgets.map((cat, index) => {
          const catPercentage = ((cat.spent / cat.budget) * 100).toFixed(1);
          return (
            <div key={index} style={styles.budgetItem}>
              <div style={styles.budgetHeader}>
                <div style={styles.budgetLabel}>
                  <span style={styles.budgetIcon}>{cat.icon}</span>
                  <span>{cat.category}</span>
                </div>
                <div style={styles.statusBadge}>
                  <span style={styles.statusDot}></span>
                  <span style={styles.statusText}>
                    {getStatusText(catPercentage)}
                  </span>
                </div>
              </div>
              <div style={styles.progressBar}>
                <div
                  style={{
                    ...styles.progressFill,
                    width: `${Math.min(catPercentage, 100)}%`,
                    backgroundColor: getStatusColor(catPercentage),
                  }}
                ></div>
              </div>
              <div style={styles.budgetAmounts}>
                <span style={styles.spent}>${cat.spent.toFixed(2)} spent</span>
                <span style={styles.total}>
                  ${cat.budget.toFixed(2)} budget
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "#fff",
    padding: "1.5rem",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    maxHeight: "500px",
    display: "flex",
    flexDirection: "column",
  },
  title: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: "1.5rem",
    flexShrink: 0,
  },
  noBudget: {
    textAlign: "center",
    color: "#6b7280",
    padding: "2rem",
  },
  budgetList: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
    overflowY: "auto",
    paddingRight: "0.5rem",
  },
  budgetItem: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  budgetHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  budgetLabel: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "14px",
    fontWeight: "600",
    color: "#1a1a2e",
  },
  budgetIcon: {
    fontSize: "18px",
  },
  statusBadge: {
    display: "flex",
    alignItems: "center",
    gap: "0.375rem",
  },
  statusDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    backgroundColor: "#10b981",
  },
  statusText: {
    fontSize: "12px",
    color: "#10b981",
    fontWeight: "600",
  },
  progressBar: {
    width: "100%",
    height: "8px",
    backgroundColor: "#e5e7eb",
    borderRadius: "4px",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: "4px",
    transition: "width 0.3s ease",
  },
  budgetAmounts: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "13px",
  },
  spent: {
    color: "#1a1a2e",
    fontWeight: "600",
  },
  total: {
    color: "#6b7280",
  },
};

export default BudgetAlerts;
