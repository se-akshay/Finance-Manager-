import { useState } from "react";

const AiInsights = ({ analysis, onGenerate }) => {
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    await onGenerate();
    setLoading(false);
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.titleSection}>
          <span style={styles.icon}>✨</span>
          <h2 style={styles.title}>AI Insights</h2>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          style={styles.refreshBtn}
        >
          🔄 {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {!analysis ? (
        <div style={styles.noData}>
          <div style={styles.sparkleIcon}>✨</div>
          <p style={styles.noDataText}>
            Get personalized insights about your spending patterns
          </p>
          <button
            onClick={handleGenerate}
            disabled={loading}
            style={styles.generateBtn}
          >
            <span>✨</span>
            <span>{loading ? "Generating..." : "Generate Insights"}</span>
          </button>
        </div>
      ) : (
        <div style={styles.content}>
          <div style={styles.insightSection}>
            <p style={styles.insightText}>{analysis.summary}</p>
          </div>

          {analysis.savingTips && analysis.savingTips.length > 0 && (
            <div style={styles.tipsList}>
              {analysis.savingTips.slice(0, 3).map((tip, index) => (
                <div key={index} style={styles.tipItem}>
                  <span style={styles.tipBullet}>💡</span>
                  <span style={styles.tipText}>{tip}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "#fff",
    padding: "1.5rem",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1.5rem",
  },
  titleSection: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  icon: {
    fontSize: "20px",
  },
  title: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#1a1a2e",
    margin: 0,
  },
  refreshBtn: {
    padding: "0.5rem 0.75rem",
    backgroundColor: "transparent",
    border: "1px solid #e5e7eb",
    borderRadius: "6px",
    fontSize: "13px",
    color: "#6b7280",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "0.25rem",
  },
  noData: {
    textAlign: "center",
    padding: "2rem 1rem",
  },
  sparkleIcon: {
    fontSize: "48px",
    marginBottom: "1rem",
  },
  noDataText: {
    color: "#6b7280",
    marginBottom: "1.5rem",
    fontSize: "14px",
  },
  generateBtn: {
    padding: "0.75rem 1.5rem",
    backgroundColor: "#10b981",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  content: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  insightSection: {
    padding: "1rem",
    backgroundColor: "#f9fafb",
    borderRadius: "8px",
    borderLeft: "3px solid #10b981",
  },
  insightText: {
    fontSize: "14px",
    color: "#1a1a2e",
    lineHeight: "1.6",
    margin: 0,
  },
  tipsList: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  tipItem: {
    display: "flex",
    gap: "0.75rem",
    alignItems: "flex-start",
  },
  tipBullet: {
    fontSize: "16px",
    flexShrink: 0,
  },
  tipText: {
    fontSize: "13px",
    color: "#6b7280",
    lineHeight: "1.5",
  },
};

export default AiInsights;
