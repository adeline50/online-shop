import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MobileMoneyPayment() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    network: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
const navigate = useNavigate();
const handleCancel = () => navigate("/buy");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="full-screen" style={styles.successPage}>
        <h1>✅ Payment Successful</h1>
        <p>Thank you, {formData.name}! Your mobile money payment was processed.</p>
      </section>
    );
  }

  return (
    <section className="full-screen" style={styles.container}>
      <h1>📱 Mobile Money Payment</h1>
      <p style={{ marginBottom: "20px" }}>
        Enter your mobile money details below.
      </p>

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

        <label style={styles.label}>Phone Number:</label>
        <input
          type="text"
          name="phone"
          placeholder="+250 7XX XXX XXX"
          required
          value={formData.phone}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Network:</label>
        <select
          name="network"
          required
          value={formData.network}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="">Select your network</option>
          <option value="MTN">MTN</option>
          <option value="Airtel">Airtel</option>
        </select>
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
    background: "yellow",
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
  label:{
    color:"#3a19a8ff"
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
    background: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    width: "80%",
    btnGroup: {
  display: "flex",
  justifyContent: "space-between",
  gap: "10px", // optional space between buttons
  marginTop: "10px",
},
cancelBtn: {
  background: "#dc3545",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
  flex: 1, // make both buttons equal width
},
button: {
  background: "#007bff",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
  flex: 1, // make both buttons equal width
},

  },
};
