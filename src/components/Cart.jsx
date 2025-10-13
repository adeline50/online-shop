import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import navigation hook

export default function Cart({ items, onRemove }) {
  const navigate = useNavigate(); // ✅ Hook for redirection

  const total = items.reduce((sum, item) => sum + item.price, 0);

  // ✅ Function that redirects user to Buy page
  const handleBuyNow = () => {
    navigate("/buy"); // redirects to the Buy component route
  };

  return (
    <div>
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p>No items added yet.</p>
      ) : (
        <div>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {items.map((item, index) => (
              <li
                key={index}
                style={{
                  marginBottom: "15px",
                  background: "#111",
                  padding: "10px",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: "100px", borderRadius: "8px" }}
                  />
                  <div>
                    <p>{item.name}</p>
                    <p>${item.price}</p>
                  </div>
                </div>
                <button
                  style={{ background: "#e63946", color: "#fff", border: "none", borderRadius: "5px", padding: "5px 10px", cursor: "pointer" }}
                  onClick={() => onRemove(item.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <h3>Total: ${total}</h3>

          {/* ✅ Redirects user to /buy when clicked */}
          <button
            onClick={handleBuyNow}
            style={{
              background: "#28a745",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "10px 20px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Buy Now
          </button>
        </div>
      )}
    </div>
  );
}
