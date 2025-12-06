import { Link } from "react-router-dom";
import RegisterForm from "../components/Auth/RegisterForm";

const Register = () => {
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

          <h2 style={styles.heroTitle}>
            Start your journey to financial freedom
          </h2>

          <div style={styles.featuresList}>
            <div style={styles.featureItem}>
              <span style={styles.checkIcon}>✓</span>
              <span style={styles.featureText}>
                Track all your spending in one place
              </span>
            </div>
            <div style={styles.featureItem}>
              <span style={styles.checkIcon}>✓</span>
              <span style={styles.featureText}>
                Get AI-powered financial insights
              </span>
            </div>
            <div style={styles.featureItem}>
              <span style={styles.checkIcon}>✓</span>
              <span style={styles.featureText}>
                Set and monitor budgets effortlessly
              </span>
            </div>
            <div style={styles.featureItem}>
              <span style={styles.checkIcon}>✓</span>
              <span style={styles.featureText}>
                Import transactions from CSV
              </span>
            </div>
          </div>

          <div style={styles.footerText}>
            Free to start • No credit card required • Cancel anytime
          </div>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div style={styles.rightSection}>
        <RegisterForm />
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
    marginBottom: "3rem",
    color: "#fff",
  },
  featuresList: {
    marginBottom: "4rem",
  },
  featureItem: {
    display: "flex",
    alignItems: "center",
    marginBottom: "1.25rem",
  },
  checkIcon: {
    width: "24px",
    height: "24px",
    backgroundColor: "rgba(46, 204, 113, 0.3)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginRight: "1rem",
    fontSize: "14px",
    fontWeight: "bold",
  },
  featureText: {
    fontSize: "18px",
    color: "rgba(255, 255, 255, 0.95)",
  },
  footerText: {
    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.7)",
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

export default Register;
