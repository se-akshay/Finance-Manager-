import { useState } from "react";
import API from "../../utils/api";

const AiInsights = ({ analysis, onGenerate }) => {
  const [loading, setLoading] = useState(false);
  const [chatMode, setChatMode] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    await onGenerate();
    setLoading(false);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage = inputMessage.trim();
    setInputMessage("");

    // Add user message to chat
    setChatMessages((prev) => [...prev, { type: "user", text: userMessage }]);
    setChatLoading(true);

    try {
      const response = await API.post("/ai/chat", { message: userMessage });

      // Add AI response to chat
      setChatMessages((prev) => [
        ...prev,
        { type: "ai", text: response.data.response },
      ]);
    } catch (error) {
      setChatMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: "Sorry, I couldn't process your request. Please try again.",
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.titleSection}>
          <span style={styles.icon}>✨</span>
          <h2 style={styles.title}>AI Insights</h2>
        </div>
        <div style={styles.headerButtons}>
          <button
            onClick={() => setChatMode(!chatMode)}
            style={{
              ...styles.modeBtn,
              ...(chatMode ? styles.modeBtnActive : {}),
            }}
          >
            💬 {chatMode ? "View Insights" : "Chat"}
          </button>
          {!chatMode && (
            <button
              onClick={handleGenerate}
              disabled={loading}
              style={styles.refreshBtn}
            >
              🔄 {loading ? "Loading..." : "Refresh"}
            </button>
          )}
        </div>
      </div>

      {chatMode ? (
        <div style={styles.chatContainer}>
          <div style={styles.chatMessages}>
            {chatMessages.length === 0 ? (
              <div style={styles.chatWelcome}>
                <div style={styles.chatWelcomeIcon}>💬</div>
                <p style={styles.chatWelcomeText}>
                  Ask me anything about your transactions!
                </p>
                <p style={styles.chatExamples}>
                  Try: "What was my total spending in May 2025?" or "Show me my
                  food expenses"
                </p>
              </div>
            ) : (
              chatMessages.map((msg, index) => (
                <div
                  key={index}
                  style={
                    msg.type === "user" ? styles.userMessage : styles.aiMessage
                  }
                >
                  <div style={styles.messageAvatar}>
                    {msg.type === "user" ? "👤" : "🤖"}
                  </div>
                  <div style={styles.messageContent}>{msg.text}</div>
                </div>
              ))
            )}
            {chatLoading && (
              <div style={styles.aiMessage}>
                <div style={styles.messageAvatar}>🤖</div>
                <div style={styles.messageContent}>
                  <div style={styles.typingIndicator}>
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                  </div>
                </div>
              </div>
            )}
          </div>
          <form onSubmit={handleSendMessage} style={styles.chatInputForm}>
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask about your transactions..."
              style={styles.chatInput}
              disabled={chatLoading}
            />
            <button
              type="submit"
              style={styles.chatSendBtn}
              disabled={chatLoading || !inputMessage.trim()}
            >
              ➤
            </button>
          </form>
        </div>
      ) : (
        <>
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
        </>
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
  headerButtons: {
    display: "flex",
    gap: "0.5rem",
  },
  modeBtn: {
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
  modeBtnActive: {
    backgroundColor: "#10b981",
    color: "#fff",
    borderColor: "#10b981",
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
  chatContainer: {
    display: "flex",
    flexDirection: "column",
    height: "400px",
  },
  chatMessages: {
    flex: 1,
    overflowY: "auto",
    padding: "1rem",
    backgroundColor: "#f9fafb",
    borderRadius: "8px",
    marginBottom: "1rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  chatWelcome: {
    textAlign: "center",
    padding: "2rem 1rem",
  },
  chatWelcomeIcon: {
    fontSize: "48px",
    marginBottom: "1rem",
  },
  chatWelcomeText: {
    color: "#1a1a2e",
    marginBottom: "0.5rem",
    fontSize: "16px",
    fontWeight: "600",
  },
  chatExamples: {
    color: "#6b7280",
    fontSize: "13px",
    fontStyle: "italic",
  },
  userMessage: {
    display: "flex",
    gap: "0.75rem",
    alignSelf: "flex-end",
    maxWidth: "80%",
  },
  aiMessage: {
    display: "flex",
    gap: "0.75rem",
    alignSelf: "flex-start",
    maxWidth: "80%",
  },
  messageAvatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: "#e5e7eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    flexShrink: 0,
  },
  messageContent: {
    padding: "0.75rem 1rem",
    borderRadius: "12px",
    fontSize: "14px",
    lineHeight: "1.5",
    backgroundColor: "#fff",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
  },
  typingIndicator: {
    display: "flex",
    gap: "0.25rem",
    fontSize: "20px",
    color: "#6b7280",
  },
  chatInputForm: {
    display: "flex",
    gap: "0.5rem",
  },
  chatInput: {
    flex: 1,
    padding: "0.75rem 1rem",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none",
  },
  chatSendBtn: {
    padding: "0.75rem 1.25rem",
    backgroundColor: "#10b981",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "18px",
    fontWeight: "600",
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
