const TransactionList = ({ transactions, onDelete }) => {
  if (!transactions || transactions.length === 0) {
    return (
      <div style={styles.emptyState}>
        <span style={styles.emptyIcon}>📊</span>
        <p style={styles.emptyText}>No transactions found</p>
      </div>
    );
  }

  const getCategoryIcon = (category) => {
    const icons = {
      Food: "🍕",
      Rent: "🏠",
      Transport: "🚗",
      Shopping: "🛍️",
      Subscriptions: "📱",
      Entertainment: "🎬",
      Healthcare: "💊",
      Utilities: "💡",
      Others: "📦",
    };
    return icons[category] || "📦";
  };

  const getCategoryColor = (category) => {
    const colors = {
      Food: "#3b82f6",
      Rent: "#8b5cf6",
      Transport: "#f59e0b",
      Shopping: "#3b82f6",
      Subscriptions: "#6366f1",
      Entertainment: "#3b82f6",
      Healthcare: "#10b981",
      Utilities: "#3b82f6",
      Others: "#64748b",
    };
    return colors[category] || "#3b82f6";
  };

  return (
    <div style={styles.listContainer}>
      {transactions.map((transaction) => (
        <div
          key={transaction._id}
          style={styles.transactionCard}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#f8fafc";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "white";
          }}
        >
          <div style={styles.cardLeft}>
            <div style={styles.iconWrapper}>
              <span style={styles.categoryIcon}>
                {getCategoryIcon(transaction.category)}
              </span>
            </div>

            <div style={styles.transactionInfo}>
              <h4 style={styles.description}>{transaction.description}</h4>
              <div style={styles.metadata}>
                <span
                  style={{
                    ...styles.categoryBadge,
                    background: getCategoryColor(transaction.category),
                  }}
                >
                  {transaction.category}
                </span>
                <span style={styles.separator}>•</span>
                <span style={styles.date}>
                  {new Date(transaction.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          <div style={styles.cardRight}>
            <span style={styles.amount}>
              -${Math.abs(transaction.amount).toFixed(2)}
            </span>
            <button
              onClick={() => onDelete(transaction._id)}
              style={styles.deleteBtn}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#fee2e2";
                e.currentTarget.style.color = "#dc2626";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#9ca3af";
              }}
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  listContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  transactionCard: {
    background: "white",
    borderRadius: "10px",
    padding: "clamp(12px, 3vw, 16px)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #e5e7eb",
    transition: "all 0.15s ease",
    cursor: "pointer",
    flexWrap: "wrap",
    gap: "10px",
  },
  cardLeft: {
    display: "flex",
    alignItems: "center",
    gap: "clamp(10px, 2vw, 14px)",
    flex: "1 1 auto",
    minWidth: "200px",
  },
  iconWrapper: {
    width: "clamp(36px, 8vw, 44px)",
    height: "clamp(36px, 8vw, 44px)",
    background: "#f9fafb",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  categoryIcon: {
    fontSize: "clamp(18px, 4vw, 22px)",
  },
  transactionInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    overflow: "hidden",
  },
  description: {
    margin: 0,
    fontSize: "clamp(13px, 3vw, 15px)",
    fontWeight: "600",
    color: "#1f2937",
    wordBreak: "break-word",
  },
  metadata: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    fontSize: "clamp(11px, 2.5vw, 13px)",
    flexWrap: "wrap",
  },
  categoryBadge: {
    color: "white",
    padding: "3px 10px",
    borderRadius: "5px",
    fontSize: "clamp(10px, 2vw, 11px)",
    fontWeight: "600",
    textTransform: "capitalize",
    whiteSpace: "nowrap",
  },
  separator: {
    color: "#9ca3af",
  },
  date: {
    color: "#9ca3af",
    fontSize: "clamp(11px, 2vw, 12px)",
    whiteSpace: "nowrap",
  },
  cardRight: {
    display: "flex",
    alignItems: "center",
    gap: "clamp(10px, 3vw, 20px)",
    flexShrink: 0,
  },
  amount: {
    fontSize: "clamp(14px, 3vw, 16px)",
    fontWeight: "700",
    color: "#ef4444",
    whiteSpace: "nowrap",
  },
  deleteBtn: {
    background: "transparent",
    border: "none",
    borderRadius: "6px",
    width: "clamp(28px, 6vw, 32px)",
    height: "clamp(28px, 6vw, 32px)",
    minWidth: "44px",
    minHeight: "44px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: "clamp(16px, 3vw, 18px)",
    fontWeight: "600",
    color: "#9ca3af",
    transition: "all 0.2s ease",
  },
  emptyState: {
    textAlign: "center",
    padding: "clamp(40px, 10vw, 60px) 20px",
    color: "#9ca3af",
  },
  emptyIcon: {
    fontSize: "clamp(48px, 12vw, 64px)",
    display: "block",
    marginBottom: "16px",
  },
  emptyText: {
    fontSize: "clamp(14px, 3vw, 16px)",
    margin: 0,
  },
};

export default TransactionList;
