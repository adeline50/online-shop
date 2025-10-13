import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function PayPalPayment() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
const navigate = useNavigate();
const handleCancel = () => navigate("/buy");
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="full-screen" style={styles.successPage}>
        <h1>✅ PayPal Payment Complete</h1>
        <p>Payment processed for {formData.email}</p>
      </section>
    );
  }

  return (
    <section className="full-screen" style={styles.container}>
      <h1>💰 Pay with PayPal</h1>
      <p style={{ marginBottom: "20px" }}>Log in to your PayPal account below.</p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>PayPal Email</label>
        <input
          type="email"
          name="email"
          required
          placeholder="your@email.com"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Password</label>
        <input
          type="password"
          name="password"
          required
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
        />
  <div style={styles.btnGroup}>
        <button type="submit" style={styles.button}>
          Proceed to PayPal
        </button>
          
  
  <button type="button" onClick={handleCancel} style={styles.cancelBtn}>Cancel</button>
</div>

      </form>
   

    </section>
  );
}

const styles = {
  ...{
    container: {
      background: "#f5f5f5",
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
      background: "#003087",
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "16px",
      width: "100%",
    },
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
