const BudgetProgress = ({ budget, spending }) => {
  if (!budget) return null;

  const totalPercentage = (spending.total / budget.totalBudget) * 100;

  const getProgressColor = (percentage) => {
    if (percentage >= 100) return "#e74c3c";
    if (percentage >= budget.alertThreshold) return "#f39c12";
    return "#2ecc71";
  };

  const categories = Object.keys(budget.categoryBudgets).filter(
    (cat) => budget.categoryBudgets[cat] > 0
  );

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <div style={styles.iconWrapper}>
          <span style={styles.chartIcon}>📈</span>
        </div>
        <div>
          <h2 style={styles.cardTitle}>Budget Progress</h2>
          <p style={styles.cardSubtitle}>
            Track your spending against budget limits
          </p>
        </div>
      </div>

      {/* Total Budget Progress */}
      <div style={styles.totalProgressSection}>
        <div style={styles.progressHeader}>
          <h3 style={styles.categoryName}>💰 Total Budget</h3>
          <span style={styles.amounts}>
            ${spending.total.toFixed(2)} / ${budget.totalBudget.toFixed(2)}
          </span>
        </div>
        <div style={styles.progressBar}>
          <div
            style={{
              ...styles.progressFill,
              width: `${Math.min(totalPercentage, 100)}%`,
              background:
                totalPercentage >= 100
                  ? "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)"
                  : totalPercentage >= budget.alertThreshold
                  ? "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
                  : "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            }}
          >
            <span style={styles.progressText}>
              {totalPercentage.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>

      {/* Category Budgets Progress */}
      {categories.length > 0 && (
        <>
          <div style={styles.divider}></div>
          <h3 style={styles.sectionTitle}>Category Budgets</h3>
          <div style={styles.categoriesGrid}>
            {categories.map((category) => {
              const categorySpent = spending.byCategory[category] || 0;
              const categoryBudget = budget.categoryBudgets[category];
              const categoryPercentage = (categorySpent / categoryBudget) * 100;

              return (
                <div key={category} style={styles.categoryCard}>
                  <div style={styles.progressHeader}>
                    <span style={styles.categoryName}>{category}</span>
                    <span style={styles.amounts}>
                      ${categorySpent.toFixed(2)} / ${categoryBudget.toFixed(2)}
                    </span>
                  </div>
                  <div style={styles.progressBar}>
                    <div
                      style={{
                        ...styles.progressFill,
                        width: `${Math.min(categoryPercentage, 100)}%`,
                        background:
                          categoryPercentage >= 100
                            ? "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)"
                            : categoryPercentage >= budget.alertThreshold
                            ? "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
                            : "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                      }}
                    >
                      <span style={styles.progressText}>
                        {categoryPercentage.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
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
    marginBottom: "clamp(1.5rem, 3vw, 2rem)",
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
    background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  chartIcon: {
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
  totalProgressSection: {
    padding: "clamp(1rem, 3vw, 1.5rem)",
    background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    marginBottom: "clamp(1rem, 2vw, 1.5rem)",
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
  categoriesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "clamp(0.75rem, 2vw, 1rem)",
  },
  categoryCard: {
    padding: "clamp(0.85rem, 2vw, 1rem)",
    background: "#f8fafc",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
  },
  progressSection: {
    marginBottom: "clamp(1rem, 2vw, 1.5rem)",
  },
  progressHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "0.75rem",
    alignItems: "center",
    gap: "0.5rem",
    flexWrap: "wrap",
  },
  categoryName: {
    fontWeight: "700",
    color: "#1e293b",
    fontSize: "clamp(0.85rem, 2vw, 0.95rem)",
  },
  amounts: {
    color: "#64748b",
    fontSize: "clamp(0.8rem, 2vw, 0.9rem)",
    fontWeight: "600",
    whiteSpace: "nowrap",
  },
  progressBar: {
    width: "100%",
    height: "clamp(28px, 6vw, 32px)",
    backgroundColor: "#e2e8f0",
    borderRadius: "16px",
    overflow: "hidden",
    position: "relative",
    boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
  },
  progressFill: {
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "width 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
    minWidth: "50px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
  },
  progressText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: "clamp(0.75rem, 2vw, 0.85rem)",
    textShadow: "0 1px 2px rgba(0,0,0,0.2)",
  },
  subtitle: {
    color: "#2c3e50",
    marginTop: "1.5rem",
    marginBottom: "1rem",
    borderBottom: "2px solid #3498db",
    paddingBottom: "0.5rem",
  },
};

export default BudgetProgress;
