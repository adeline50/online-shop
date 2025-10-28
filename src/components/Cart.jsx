import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cart({ items, onRemove }) {
  const navigate = useNavigate();
  const [showSignup, setShowSignup] = useState(false);
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
  });
  const [isSignedUp, setIsSignedUp] = useState(false);

  const total = items.reduce((sum, item) => sum + item.price, 0);

  const handleBuyNow = () => {
    if (!isSignedUp) {
      setShowSignup(true); // show signup form first
      return;
    }
    navigate("/buy");
  };

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();

    const { firstName, lastName, email, phone, address } = userData;
    if (!firstName || !lastName || !email || !phone || !address) {
      alert("Please fill out all fields before continuing.");
      return;
    }

    setIsSignedUp(true);
    setShowSignup(false);
    alert(`Welcome, ${firstName}! You can now proceed to buy.`);
    navigate("/buy");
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
                    <p style={{ margin: 0, color: "#fff" }}>{item.name}</p>
                    <p style={{ margin: 0, color: "#fff" }}>${item.price}</p>
                  </div>
                </div>
                <button
                  style={{
                    background: "#e63946",
                    color: "#fff",
                    border: "none",
                    borderRadius: "5px",
                    padding: "5px 10px",
                    cursor: "pointer",
                  }}
                  onClick={() => onRemove(item.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <h3 style={{ color: "#fff" }}>Total: ${total}</h3>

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

      {/* Signup Popup */}
      {showSignup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0, 0, 0, 0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              color: "#000",
              padding: "30px",
              borderRadius: "10px",
              width: "400px",
              boxShadow: "0 0 15px rgba(0,0,0,0.3)",
            }}
          >
            <h3 style={{ textAlign: "center", marginBottom: "15px" }}>Sign Up to Continue</h3>
            <form onSubmit={handleSignupSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={userData.firstName}
                onChange={handleChange}
                style={inputStyle}
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={userData.lastName}
                onChange={handleChange}
                style={inputStyle}
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={userData.email}
                onChange={handleChange}
                style={inputStyle}
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={userData.phone}
                onChange={handleChange}
                style={inputStyle}
              />
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={userData.address}
                onChange={handleChange}
                style={inputStyle}
              />

              <button
                type="submit"
                style={{
                  background: "#28a745",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  padding: "10px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Sign Up & Continue
              </button>
              <button
                type="button"
                onClick={() => setShowSignup(false)}
                style={{
                  background: "#ccc",
                  border: "none",
                  borderRadius: "6px",
                  padding: "10px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  outline: "none",
  fontSize: "14px",
};
