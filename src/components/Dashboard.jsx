import React from "react";
import dashboardImg from "../assets/dashboard.jpg"; // your image path

export default function Dashboard() {
  return (
    <section 
      className="full-background"
      style={{ backgroundImage: `url(${dashboardImg})` }}
    >
      <h1>Welcome to Our School</h1>
    </section>
  );
}
