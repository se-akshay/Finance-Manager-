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
    marginBottom: "clamp(1.5rem, 4vw, 3rem)",
    color: "#fff",
  },
  featuresList: {
    marginBottom: "clamp(2rem, 4vw, 4rem)",
  },
  featureItem: {
    display: "flex",
    alignItems: "center",
    marginBottom: "clamp(0.875rem, 2vw, 1.25rem)",
  },
  checkIcon: {
    width: "clamp(20px, 4vw, 24px)",
    height: "clamp(20px, 4vw, 24px)",
    backgroundColor: "rgba(46, 204, 113, 0.3)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginRight: "1rem",
    fontSize: "clamp(12px, 2vw, 14px)",
    fontWeight: "bold",
  },
  featureText: {
    fontSize: "clamp(14px, 2.5vw, 18px)",
    color: "rgba(255, 255, 255, 0.95)",
  },
  footerText: {
    fontSize: "clamp(12px, 2vw, 14px)",
    color: "rgba(255, 255, 255, 0.7)",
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
}

export default Register;
