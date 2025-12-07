import { Link } from "react-router-dom";
import LoginForm from "../components/Auth/LoginForm";

const Login = () => {
  return (
    <div style={styles.container}>
      {/* Left Side - Hero Section */}
      <div style={styles.leftSection}>
        <div style={styles.heroContent}>
          <div style={styles.logoContainer}>
            <div style={styles.logo}>
              <span style={styles.logoIcon}>📈</span>
            </div>
            <h1 style={styles.brandName}>FinanceFlow</h1>
          </div>

          <h2 style={styles.heroTitle}>Take control of your finances</h2>
          <p style={styles.heroSubtitle}>
            Track spending, set budgets, and get AI-powered insights to help you
            save more and spend smarter.
          </p>

          <div style={styles.statsContainer}>
            <div style={styles.statItem}>
              <div style={styles.statValue}>50K+</div>
              <div style={styles.statLabel}>Active Users</div>
            </div>
            <div style={styles.statItem}>
              <div style={styles.statValue}>$2M+</div>
              <div style={styles.statLabel}>Saved Monthly</div>
            </div>
            <div style={styles.statItem}>
              <div style={styles.statValue}>4.9⭐</div>
              <div style={styles.statLabel}>User Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div style={styles.rightSection}>
        <LoginForm />
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    width: "100%",
    flexDirection: "row",
  },
  leftSection: {
    flex: 1,
    background:
      "linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #3d7eaa 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "clamp(1.5rem, 4vw, 4rem) clamp(1.25rem, 3vw, 3rem)",
    color: "#fff",
  },
  heroContent: {
    maxWidth: "500px",
    width: "100%",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    marginBottom: "clamp(1.5rem, 4vw, 3rem)",
  },
  logo: {
    width: "clamp(40px, 8vw, 50px)",
    height: "clamp(40px, 8vw, 50px)",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginRight: "1rem",
  },
  logoIcon: {
    fontSize: "clamp(20px, 4vw, 24px)",
  },
  brandName: {
    fontSize: "clamp(20px, 4vw, 28px)",
    fontWeight: "600",
    margin: 0,
  },
  heroTitle: {
    fontSize: "clamp(28px, 6vw, 48px)",
    fontWeight: "700",
    lineHeight: "1.2",
    marginBottom: "clamp(1rem, 2vw, 1.5rem)",
    color: "#fff",
  },
  heroSubtitle: {
    fontSize: "clamp(14px, 2.5vw, 18px)",
    lineHeight: "1.6",
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: "clamp(2rem, 4vw, 4rem)",
  },
  statsContainer: {
    display: "flex",
    gap: "clamp(1.5rem, 4vw, 3rem)",
    flexWrap: "wrap",
  },
  statItem: {
    flex: "1 1 auto",
    minWidth: "80px",
  },
  statValue: {
    fontSize: "clamp(24px, 5vw, 32px)",
    fontWeight: "700",
    marginBottom: "0.5rem",
  },
  statLabel: {
    fontSize: "clamp(12px, 2vw, 14px)",
    color: "rgba(255, 255, 255, 0.8)",
  },
  rightSection: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "clamp(1.5rem, 3vw, 2rem)",
  },
};

// Add media query for mobile
if (typeof window !== "undefined" && window.innerWidth <= 768) {
  styles.container.flexDirection = "column";
  styles.leftSection.minHeight = "auto";
  styles.leftSection.padding = "2rem 1.5rem";
  styles.rightSection.padding = "1.5rem";
  styles.statsContainer.justifyContent = "space-around";
}

export default Login;
