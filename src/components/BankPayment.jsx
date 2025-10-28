import React, { useState } from "react";
  import { useNavigate } from "react-router-dom";
export default function BankTransferPayment() {
  const [formData, setFormData] = useState({
    name: "",
    accountNumber: "",
    bankName: "",
  });
const navigate = useNavigate();
const handleCancel = () => navigate("/buy");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="full-screen" style={styles.successPage}>
        <h1>✅ Bank Transfer Complete</h1>
        <p>
          Thank you, {formData.name}. Your transfer to {formData.bankName} is being processed.
        </p>
      </section>
    );
  }

  return (
    <section className="full-screen" style={styles.container}>
      <h1>🏦 Bank Transfer Payment</h1>
      <p style={{ marginBottom: "20px" }}>Enter your bank transfer details below.</p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          required
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Account Number</label>
        <input
          type="text"
          name="accountNumber"
          placeholder="Enter your account number"
          required
          value={formData.accountNumber}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Bank Name</label>
        <input
          type="text"
          name="bankName"
          placeholder="Enter your bank name"
          required
          value={formData.bankName}
          onChange={handleChange}
          style={styles.input}
        />
  <div style={styles.btnGroup}>
        <button type="submit" style={styles.button}>Proceed to Pay</button>
          
  
  <button type="button" onClick={handleCancel} style={styles.cancelBtn}>Cancel</button>
</div>
      </form>
  

    </section>
  );
}

const styles = {
  container: {
    background: "#bdb1b1ff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  successPage: {
    background: "#d1fae5",
    color: "#065f46",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  form: {
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    width: "90%",
    maxWidth: "400px",
  },
  label: { display: "block", marginBottom: "5px", fontWeight: "500" },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginBottom: "15px",
  },
  button: {
    background: "#28a745",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    width: "100%",
  },
  btnGroup: { display: "flex", gap: "10px", marginTop: "10px" },
payBtn: {
  background: "#28a745",
  color: "white",
  border: "none",
  padding: "10px",
  borderRadius: "8px",
  cursor: "pointer",
  flex: 1,
},
cancelBtn: {
  background: "#e63946",
  color: "white",
  border: "none",
  padding: "10px",
  borderRadius: "8px",
  cursor: "pointer",
  flex: 1,
},

};
