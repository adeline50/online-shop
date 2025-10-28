import React from "react";
import dashboardImg from "../assets/dashboard.jpg"; // background image

export default function Dashboard() {
  return (
    <section
      className="full-background"
      style={{
        backgroundImage: `url(${dashboardImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "3rem", textShadow: "2px 2px 8px rgba(0,0,0,0.7)" }}>
        Welcome to Our Online Shop
      </h1>
    </section>
  );
}
