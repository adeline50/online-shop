import React from "react";
import { useNavigate } from "react-router-dom";

// Import your images
import a from "../assets/a.jpg";
import b from "../assets/b.jpg";
import d from "../assets/d.jpg";
import e from "../assets/e.jpg";
import f from "../assets/f.jpg";
import g from "../assets/g.jpg";
import h from "../assets/h.jpg";
import i from "../assets/i.jpg";
import j from "../assets/j.jpg";
import k from "../assets/k.jpg";
import l from "../assets/l.jpg";
import m from "../assets/m.jpg";
import n from "../assets/n.jpg";
import o from "../assets/o.jpg";
import p from "../assets/p.jpg";

export default function Products({ addToCart, theme }) {
  const navigate = useNavigate();

  const images = [a, b, d, e, f, g, h, i, j, k, l, m, n, o, p];

  const products = images.map((img, index) => ({
    id: index + 1,
    name: `Product ${String.fromCharCode(65 + index)}`,
    price: Math.floor(Math.random() * 1000) + 100,
    image: img,
    rating: (Math.random() * 2 + 3).toFixed(1),
    reviews: Math.floor(Math.random() * 200),
    isNew: Math.random() > 0.5,
    discount: [0, 5, 10, 15, 20][Math.floor(Math.random() * 5)],
    description:
      "This is a high-quality product with excellent performance, durability, and style. Perfect for your daily needs.",
  }));

  const productCardStyle = {
    background: theme === "dark" ? "#111" : "#fff",
    color: theme === "dark" ? "#fff" : "#000",
    padding: "15px",
    borderRadius: "12px",
    width: "220px",
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    textAlign: "center",
    boxShadow:
      theme === "dark" ? "0 4px 15px rgba(0,0,0,0.6)" : "0 4px 12px rgba(0,0,0,0.1)",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
    position: "relative",
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = "translateY(-5px)";
    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow =
      theme === "dark"
        ? "0 4px 15px rgba(0,0,0,0.6)"
        : "0 4px 12px rgba(0,0,0,0.1)";
  };

  // ✅ Double-click handler
  const handleDoubleClick = (product) => {
    navigate(`/products/${product.id}`, { state: { product } });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Available Products</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={productCardStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onDoubleClick={() => handleDoubleClick(product)} // ✅ Navigation on double click
          >
            {product.isNew && (
              <span
                style={{
                  position: "absolute",
                  top: "10px",
                  left: "10px",
                  background: "green",
                  color: "#fff",
                  padding: "3px 6px",
                  fontSize: "12px",
                  borderRadius: "6px",
                }}
              >
                NEW
              </span>
            )}
            {product.discount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  background: "red",
                  color: "#fff",
                  padding: "3px 6px",
                  fontSize: "12px",
                  borderRadius: "6px",
                }}
              >
                -{product.discount}%
              </span>
            )}

            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "180px",
                height: "180px",
                borderRadius: "10px",
                objectFit: "cover",
              }}
            />
            <h3 style={{ fontWeight: "bold", margin: "5px 0" }}>{product.name}</h3>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "14px",
              }}
            >
              <span style={{ color: "#FFD700" }}>★</span>
              <span>{product.rating}</span>
              <span style={{ color: "#888" }}>({product.reviews})</span>
            </div>

            <div
              style={{
                display: "flex",
                gap: "8px",
                alignItems: "center",
                marginTop: "5px",
              }}
            >
              <span style={{ fontWeight: "bold" }}>${product.price}</span>
              {product.discount > 0 && (
                <span
                  style={{
                    textDecoration: "line-through",
                    color: "#888",
                  }}
                >
                  ${Math.round(product.price * (1 + product.discount / 100))}
                </span>
              )}
            </div>

            <button
              onClick={() => addToCart(product)}
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                border: "none",
                borderRadius: "8px",
                background: "#007BFF",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#0056b3")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#007BFF")}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
