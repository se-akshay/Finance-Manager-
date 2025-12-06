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
  },
  leftSection: {
    flex: 1,
    background:
      "linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #3d7eaa 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "4rem 3rem",
    color: "#fff",
  },
  heroContent: {
    maxWidth: "500px",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    marginBottom: "3rem",
  },
  logo: {
    width: "50px",
    height: "50px",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginRight: "1rem",
  },
  logoIcon: {
    fontSize: "24px",
  },
  brandName: {
    fontSize: "28px",
    fontWeight: "600",
    margin: 0,
  },
  heroTitle: {
    fontSize: "48px",
    fontWeight: "700",
    lineHeight: "1.2",
    marginBottom: "1.5rem",
    color: "#fff",
  },
  heroSubtitle: {
    fontSize: "18px",
    lineHeight: "1.6",
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: "4rem",
  },
  statsContainer: {
    display: "flex",
    gap: "3rem",
  },
  statItem: {
    flex: 1,
  },
  statValue: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "0.5rem",
  },
  statLabel: {
    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.8)",
  },
  rightSection: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
  },
};

export default Login;
