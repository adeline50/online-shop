import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CardPayment() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCancel = () => navigate("/buy"); // 🔙 redirect to Buy page

  if (submitted) {
    return (
      <section style={styles.successPage}>
        <h1>✅ Payment Successful</h1>
        <p>Thank you, {formData.name}! Your payment has been processed.</p>
      </section>
    );
  }

  return (
    <section style={styles.container}>
      <h1>💳 Credit / Debit Card Payment</h1>
      <p>Enter your card details below.</p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter your name"
          style={styles.input}
        />

        <label style={styles.label}>Card Number</label>
        <input
          type="text"
          name="cardNumber"
          value={formData.cardNumber}
          onChange={handleChange}
          required
          placeholder="1234 5678 9012 3456"
          maxLength="19"
          style={styles.input}
        />

        <div style={{ display: "flex", gap: "10px" }}>
          <div style={{ flex: 1 }}>
            <label style={styles.label}>Expiry Date</label>
            <input
              type="text"
              name="expiry"
              value={formData.expiry}
              onChange={handleChange}
              required
              placeholder="MM/YY"
              maxLength="5"
              style={styles.input}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={styles.label}>CVV</label>
            <input
              type="password"
              name="cvv"
              value={formData.cvv}
              onChange={handleChange}
              required
              placeholder="123"
              maxLength="3"
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.btnGroup}>
          <button type="submit" style={styles.payBtn}>
            Pay Now
          </button>
          <button type="button" onClick={handleCancel} style={styles.cancelBtn}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

const styles = {
  container: {
    background: "#766e6eff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    minHeight: "100vh",
  },
  successPage: {
    background: "#d1fae5",
    color: "#065f46",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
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
  btnGroup: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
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
