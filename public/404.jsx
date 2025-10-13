import React from "react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <section
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#f8d7da",
        color: "#721c24",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1 style={{ fontSize: "6rem", margin: "0" }}>404</h1>
      <h2>Oops! Page Not Found</h2>
      <p>
        The page you are looking for doesn’t exist or has been moved.
      </p>
      <button
        onClick={() => navigate("/")}
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
          background: "#721c24",
          color: "#fff",
          fontSize: "16px",
        }}
      >
        Go Back Home
      </button>
    </section>
  );
}
