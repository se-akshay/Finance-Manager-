import { useState, useEffect } from "react";
import API from "../utils/api";
import Layout from "../components/Layout/Layout";
import TransactionForm from "../components/Transactions/TransactionForm";
import TransactionList from "../components/Transactions/TransactionList";
import CSVUpload from "../components/Transactions/CSVUpload";

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    category: "",
  });

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.startDate) params.append("startDate", filters.startDate);
      if (filters.endDate) params.append("endDate", filters.endDate);
      if (filters.category) params.append("category", filters.category);

      const { data } = await API.get(`/transactions?${params.toString()}`);
      setTransactions(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      setLoading(false);
    }
  };

  const handleAdd = async (formData) => {
    try {
      await API.post("/transactions", formData);
      fetchTransactions();
      alert("Transaction added successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add transaction");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this transaction?"))
      return;

    try {
      await API.delete(`/transactions/${id}`);
      fetchTransactions();
      alert("Transaction deleted successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete transaction");
    }
  };

  const handleCSVUpload = async (file) => {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const { data } = await API.post("/transactions/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      fetchTransactions();
      alert(data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to upload CSV");
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = () => {
    fetchTransactions();
  };

  const clearFilters = () => {
    setFilters({ startDate: "", endDate: "", category: "" });
    setTimeout(() => fetchTransactions(), 100);
  };

  if (loading) {
    return (
      <Layout>
        <div className="container">Loading...</div>
      </Layout>
    );
  }

  const categories = [
    "Food",
    "Rent",
    "Transport",
    "Shopping",
    "Subscriptions",
    "Entertainment",
    "Healthcare",
    "Utilities",
    "Others",
  ];

  return (
    <Layout>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.pageTitle}>Transactions</h1>
            <p style={styles.pageSubtitle}>
              Manage and track all your financial transactions
            </p>
          </div>
        </div>

        <div style={styles.twoColumnGrid}>
          <div style={styles.uploadCard}>
            <div style={styles.cardHeader}>
              <div style={styles.iconWrapper}>
                <span style={styles.uploadIcon}>📤</span>
              </div>
              <div>
                <h3 style={styles.cardTitle}>Import Transactions</h3>
                <p style={styles.cardSubtitle}>
                  Upload CSV file to import multiple transactions
                </p>
              </div>
            </div>
            <CSVUpload onUpload={handleCSVUpload} />
          </div>

          <div style={styles.formCard}>
            <div style={styles.cardHeader}>
              <div style={styles.iconWrapper}>
                <span style={styles.addIcon}>➕</span>
              </div>
              <div>
                <h3 style={styles.cardTitle}>Add Transaction</h3>
                <p style={styles.cardSubtitle}>
                  Manually enter a new transaction
                </p>
              </div>
            </div>
            <TransactionForm onAdd={handleAdd} />
          </div>
        </div>

        <div style={styles.transactionsSection}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>📊 All Transactions</h2>
          </div>

          <div style={styles.filterBar}>
            <select
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
              style={styles.filterSelect}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleFilterChange}
              style={styles.dateInput}
              placeholder="Start Date"
            />
            <input
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={handleFilterChange}
              style={styles.dateInput}
              placeholder="End Date"
            />
            <button onClick={applyFilters} style={styles.applyBtn}>
              Apply
            </button>
            <button onClick={clearFilters} style={styles.clearBtn}>
              Clear
            </button>
          </div>

          <TransactionList
            transactions={transactions}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </Layout>
  );
};

const styles = {
  container: {
    padding: "clamp(1rem, 3vw, 2rem)",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  header: {
    marginBottom: "1.5rem",
  },
  pageTitle: {
    fontSize: "clamp(1.5rem, 4vw, 2rem)",
    fontWeight: "700",
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "0.5rem",
  },
  pageSubtitle: {
    fontSize: "clamp(0.85rem, 2vw, 0.95rem)",
    color: "#64748b",
    margin: 0,
  },
  twoColumnGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "1rem",
    marginBottom: "1.5rem",
  },
  uploadCard: {
    background: "white",
    borderRadius: "12px",
    padding: "1rem",
    boxShadow: "0 4px 12px rgba(30, 60, 114, 0.08)",
    border: "1px solid #e2e8f0",
    transition: "all 0.3s ease",
  },
  formCard: {
    background: "white",
    borderRadius: "12px",
    padding: "1rem",
    boxShadow: "0 4px 12px rgba(30, 60, 114, 0.08)",
    border: "1px solid #e2e8f0",
    transition: "all 0.3s ease",
  },
  cardHeader: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.65rem",
    marginBottom: "0.85rem",
  },
  iconWrapper: {
    width: "36px",
    height: "36px",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  uploadIcon: {
    fontSize: "1.1rem",
    filter: "brightness(0) invert(1)",
  },
  addIcon: {
    fontSize: "1.1rem",
    filter: "brightness(0) invert(1)",
  },
  cardTitle: {
    fontSize: "0.95rem",
    fontWeight: "700",
    color: "#1e293b",
    margin: "0 0 0.15rem 0",
  },
  cardSubtitle: {
    fontSize: "0.75rem",
    color: "#64748b",
    margin: 0,
  },
  transactionsSection: {
    background: "white",
    borderRadius: "12px",
    padding: "clamp(1rem, 3vw, 1.75rem)",
    boxShadow: "0 4px 12px rgba(30, 60, 114, 0.08)",
    border: "1px solid #e2e8f0",
  },
  sectionHeader: {
    marginBottom: "clamp(1rem, 2vw, 1.5rem)",
    paddingBottom: "clamp(0.75rem, 2vw, 1rem)",
    borderBottom: "2px solid #f1f5f9",
  },
  sectionTitle: {
    fontSize: "clamp(1.1rem, 4vw, 1.35rem)",
    fontWeight: "700",
    color: "#1e293b",
    margin: 0,
  },
  filterBar: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
    gap: "0.5rem",
    marginBottom: "clamp(1rem, 2vw, 1.5rem)",
    padding: "clamp(0.75rem, 2vw, 1rem)",
    background: "#f8fafc",
    borderRadius: "12px",
  },
  filterSelect: {
    padding: "0.7rem 0.75rem",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "16px",
    outline: "none",
    cursor: "pointer",
    background: "white",
    color: "#475569",
    fontWeight: "500",
    transition: "all 0.2s",
    minHeight: "44px",
  },
  dateInput: {
    padding: "0.7rem 0.75rem",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    fontSize: "16px",
    outline: "none",
    background: "white",
    color: "#475569",
    fontWeight: "500",
    transition: "all 0.2s",
    minHeight: "44px",
  },
  applyBtn: {
    padding: "0.7rem 1.25rem",
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "clamp(0.85rem, 2vw, 0.95rem)",
    fontWeight: "600",
    transition: "all 0.3s",
    boxShadow: "0 2px 8px rgba(30, 60, 114, 0.25)",
    minHeight: "44px",
    whiteSpace: "nowrap",
  },
  clearBtn: {
    padding: "0.7rem 1.25rem",
    background: "white",
    color: "#64748b",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "clamp(0.85rem, 2vw, 0.95rem)",
    fontWeight: "600",
    transition: "all 0.3s",
    minHeight: "44px",
    whiteSpace: "nowrap",
  },
};

export default Transactions;
