import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

export default function ProductDetail({ addToCart, theme }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const product = location.state?.product;

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h2>Product not found</h2>
        <button
          onClick={() => navigate("/products")}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "#007BFF",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Back to Products
        </button>
      </div>
    );
  }

  const pageStyle = {
    backgroundColor: theme === "dark" ? "#000" : "#f5f5f5",
    color: theme === "dark" ? "#fff" : "#000",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    padding: "40px",
  };

  const cardStyle = {
    backgroundColor: theme === "dark" ? "#111" : "#fff",
    color: theme === "dark" ? "#fff" : "#000",
    borderRadius: "12px",
    padding: "30px",
    maxWidth: "700px",
    textAlign: "center",
    boxShadow:
      theme === "dark"
        ? "0 6px 20px rgba(255,255,255,0.1)"
        : "0 6px 20px rgba(0,0,0,0.2)",
  };

  const buttonStyle = {
    padding: "10px 20px",
    margin: "10px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  const imageStyle = {
    width: "100%",
    height: "auto",
    borderRadius: "12px",
    objectFit: "cover",
    boxShadow:
      theme === "dark"
        ? "0 4px 10px rgba(255,255,255,0.1)"
        : "0 4px 10px rgba(0,0,0,0.2)",
    marginBottom: "20px",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        {/* ✅ Image now styled like on Products page */}
        <img src={product.image} alt={product.name} style={imageStyle} />

        <h2>{product.name}</h2>
        <p style={{ color: "#888", fontSize: "14px" }}>
          {product.reviews} Reviews • ⭐ {product.rating}
        </p>
        <h3 style={{ margin: "15px 0" }}>${product.price}</h3>

        <p style={{ fontSize: "16px", marginBottom: "20px" }}>
          {product.description ||
            "This is a high-quality product designed with excellent performance, durability, and comfort in mind."}
        </p>

        {/* ✅ Buttons */}
        <div>
          <button
            onClick={() => addToCart(product)}
            style={{
              ...buttonStyle,
              background: "#007BFF",
              color: "#fff",
            }}
          >
            Add to Cart
          </button>

          <button
            onClick={() => navigate("/products")}
            style={{
              ...buttonStyle,
              background: "#DC3545",
              color: "#fff",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
