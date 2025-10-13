import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Buy() {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const handleProceed = () => {
    if (!selected) return;

    // Redirect based on chosen payment method
    switch (selected) {
      case "card":
        navigate("/payment/card");
        break;
      case "paypal":
        navigate("/payment/paypal");
        break;
      case "momo":
        navigate("/payment/momo");
        break;
      case "bank":
        navigate("/payment/bank");
        break;
      default:
        break;
    }
  };

  return (
    <section
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        background: "linear-gradient(135deg, #007bff, #6610f2)",
        color: "white",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1>Select Your Payment Method</h1>
      <p style={{ marginTop: "10px", maxWidth: "600px" }}>
        Choose a payment option below to complete your purchase.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "20px",
          width: "90%",
          maxWidth: "600px",
          marginTop: "40px",
        }}
      >
        <div
          onClick={() => setSelected("card")}
          style={{
            background: selected === "card" ? "#28a745" : "white",
            color: selected === "card" ? "white" : "#333",
            padding: "20px",
            borderRadius: "12px",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          💳 <br />
          <strong>Credit / Debit Card</strong>
        </div>

        <div
          onClick={() => setSelected("paypal")}
          style={{
            background: selected === "paypal" ? "#28a745" : "white",
            color: selected === "paypal" ? "white" : "#333",
            padding: "20px",
            borderRadius: "12px",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          🅿️ <br />
          <strong>PayPal</strong>
        </div>

        <div
          onClick={() => setSelected("momo")}
          style={{
            background: selected === "momo" ? "#28a745" : "white",
            color: selected === "momo" ? "white" : "#333",
            padding: "20px",
            borderRadius: "12px",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          📱 <br />
          <strong>Mobile Money</strong>
        </div>

        <div
          onClick={() => setSelected("bank")}
          style={{
            background: selected === "bank" ? "#28a745" : "white",
            color: selected === "bank" ? "white" : "#333",
            padding: "20px",
            borderRadius: "12px",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          🏦 <br />
          <strong>Bank Transfer</strong>
        </div>
      </div>

      <button
        onClick={handleProceed}
        style={{
          marginTop: "40px",
          background: "#ffc107",
          color: "#333",
          border: "none",
          borderRadius: "8px",
          padding: "12px 30px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Proceed to Pay
      </button>
    </section>
  );
}
