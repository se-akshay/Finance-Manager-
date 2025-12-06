import { useState } from "react";

const CSVUpload = ({ onUpload }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.name.endsWith(".csv")) {
        setFile(droppedFile);
      } else {
        alert("Please upload a CSV file");
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    await onUpload(file);
    setFile(null);
    setLoading(false);
  };

  return (
    <div style={styles.uploadContainer}>
      <p style={styles.subtitle}>
        Upload a CSV file with columns:{" "}
        <strong>date, description, amount</strong>
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div
          style={{
            ...styles.dropZone,
            ...(dragActive ? styles.dropZoneActive : {}),
          }}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            style={styles.fileInput}
            id="csv-upload"
          />

          <div style={styles.uploadIcon}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path
                d="M24 32V16M24 16L18 22M24 16L30 22"
                stroke="#64748b"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M38 28V38H10V28"
                stroke="#64748b"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p style={styles.dragText}>Drag and drop your CSV file here, or</p>

          <label htmlFor="csv-upload" style={styles.browseButton}>
            Browse files
          </label>

          {file && (
            <p style={styles.fileName}>
              Selected: <strong>{file.name}</strong>
            </p>
          )}
        </div>

        {file && (
          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.uploadButton,
              opacity: loading ? 0.5 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "⏳ Uploading..." : "✓ Upload CSV"}
          </button>
        )}
      </form>
    </div>
  );
};

const styles = {
  uploadContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  subtitle: {
    color: "#64748b",
    fontSize: "0.9rem",
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  dropZone: {
    border: "2px dashed #cbd5e1",
    borderRadius: "12px",
    padding: "3rem 2rem",
    textAlign: "center",
    background: "#f8fafc",
    transition: "all 0.3s ease",
    position: "relative",
    cursor: "pointer",
  },
  dropZoneActive: {
    borderColor: "#1e3c72",
    background: "#eff6ff",
  },
  fileInput: {
    position: "absolute",
    width: "100%",
    height: "100%",
    top: 0,
    left: 0,
    opacity: 0,
    cursor: "pointer",
  },
  uploadIcon: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "1rem",
  },
  dragText: {
    color: "#64748b",
    fontSize: "0.95rem",
    margin: "0 0 1rem 0",
  },
  browseButton: {
    display: "inline-block",
    padding: "0.6rem 1.5rem",
    background: "white",
    color: "#1e293b",
    border: "2px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "0.9rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  fileName: {
    marginTop: "1rem",
    color: "#1e293b",
    fontSize: "0.9rem",
  },
  uploadButton: {
    padding: "0.85rem 1.5rem",
    background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "0.95rem",
    fontWeight: "600",
    transition: "all 0.3s",
    boxShadow: "0 2px 8px rgba(16, 185, 129, 0.25)",
    cursor: "pointer",
  },
};

export default CSVUpload;
