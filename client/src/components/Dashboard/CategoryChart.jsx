import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const CategoryChart = ({ categoryTotals }) => {
  if (!categoryTotals || Object.keys(categoryTotals).length === 0) {
    return (
      <div style={styles.card}>
        <h2 style={styles.title}>Spending by Category</h2>
        <p style={styles.noData}>No data available</p>
      </div>
    );
  }

  const data = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value: parseFloat(value.toFixed(2)),
  }));

  const COLORS = [
    "#1e3c72",
    "#2ecc71",
    "#f39c12",
    "#e74c3c",
    "#9b59b6",
    "#3498db",
    "#e67e22",
    "#1abc9c",
  ];

  const categoryIcons = {
    "Rent & Housing": "🏠",
    "Food & Dining": "🍔",
    Utilities: "💡",
    Shopping: "🛍️",
    Subscriptions: "📱",
    Transport: "🚗",
    Healthcare: "❤️",
    Entertainment: "🎬",
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Spending by Category</h2>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            fill="#8884d8"
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${value}`} />
        </PieChart>
      </ResponsiveContainer>
      <div style={styles.legend}>
        {data.slice(0, 8).map((entry, index) => (
          <div key={index} style={styles.legendItem}>
            <div
              style={{
                ...styles.legendColor,
                backgroundColor: COLORS[index % COLORS.length],
              }}
            ></div>
            <span style={styles.legendText}>{entry.name}</span>
          </div>
        ))}
      </div>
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
  title: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: "1rem",
  },
  noData: {
    textAlign: "center",
    color: "#6b7280",
    padding: "2rem",
  },
  legend: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "0.75rem",
    marginTop: "1rem",
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  legendColor: {
    width: "12px",
    height: "12px",
    borderRadius: "3px",
  },
  legendText: {
    fontSize: "13px",
    color: "#6b7280",
  },
};

export default CategoryChart;
