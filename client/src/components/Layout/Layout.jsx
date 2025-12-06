import { useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const Layout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.logoContainer}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>📈</span>
          </div>
          <h1 style={styles.brandName}>FinanceFlow</h1>
        </div>

        <nav style={styles.nav}>
          <Link
            to="/dashboard"
            style={
              isActive("/dashboard") ? styles.navItemActive : styles.navItem
            }
          >
            <span style={styles.navIcon}>📊</span>
            <span>Dashboard</span>
          </Link>
          <Link
            to="/transactions"
            style={
              isActive("/transactions") ? styles.navItemActive : styles.navItem
            }
          >
            <span style={styles.navIcon}>💳</span>
            <span>Transactions</span>
          </Link>
          <Link
            to="/budget"
            style={isActive("/budget") ? styles.navItemActive : styles.navItem}
          >
            <span style={styles.navIcon}>📁</span>
            <span>Budgets</span>
          </Link>
        </nav>

        <div style={styles.userSection}>
          <div style={styles.userInfo}>
            <div style={styles.userAvatar}>
              {user?.name ? user.name.charAt(0).toUpperCase() : "S"}
            </div>
            <div>
              <div style={styles.userName}>{user?.name || "User"}</div>
              <div style={styles.userEmail}>{user?.email || ""}</div>
            </div>
          </div>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>{children}</div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f5f7fa",
  },
  sidebar: {
    width: "260px",
    background: "linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)",
    borderRight: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
    padding: "2rem 1.25rem",
    position: "fixed",
    height: "100vh",
    left: 0,
    top: 0,
    boxShadow: "2px 0 8px rgba(0, 0, 0, 0.03)",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    marginBottom: "3rem",
    paddingLeft: "0.25rem",
  },
  logo: {
    width: "44px",
    height: "44px",
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginRight: "0.75rem",
    boxShadow: "0 4px 12px rgba(30, 60, 114, 0.25)",
  },
  logoIcon: {
    fontSize: "22px",
  },
  brandName: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#1a1a2e",
    margin: 0,
    letterSpacing: "-0.5px",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "0.375rem",
    flex: 1,
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.875rem",
    padding: "0.875rem 1rem",
    borderRadius: "10px",
    color: "#6b7280",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: "500",
    transition: "all 0.2s ease",
  },
  navItemActive: {
    display: "flex",
    alignItems: "center",
    gap: "0.875rem",
    padding: "0.875rem 1rem",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    color: "#fff",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(30, 60, 114, 0.25)",
  },
  navIcon: {
    fontSize: "20px",
  },
  userSection: {
    borderTop: "1px solid #e5e7eb",
    paddingTop: "1.25rem",
    marginTop: "auto",
  },
  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    marginBottom: "1rem",
    padding: "0.75rem 0.5rem",
    borderRadius: "10px",
    backgroundColor: "#f9fafb",
  },
  userAvatar: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "600",
    color: "#fff",
    fontSize: "16px",
  },
  userName: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1a1a2e",
    marginBottom: "2px",
  },
  userEmail: {
    fontSize: "12px",
    color: "#6b7280",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    maxWidth: "140px",
  },
  logoutBtn: {
    width: "100%",
    padding: "0.625rem",
    backgroundColor: "transparent",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    color: "#6b7280",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    transition: "all 0.2s ease",
  },
  mainContent: {
    marginLeft: "260px",
    flex: 1,
    padding: "2rem",
    width: "calc(100% - 260px)",
  },
};

export default Layout;
