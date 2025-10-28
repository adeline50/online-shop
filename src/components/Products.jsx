import React from "react";
import phone from "../assets/smartphone.jpg";
import laptop from "../assets/laptop.jpg";
import smartwatch from "../assets/smartwatch.jpg";
import jacket from "../assets/jacket.jpg";
import shoes from "../assets/shoes.png";

export default function Products({ addToCart, theme }) {
  const products = [
    { id: 1, name: "Smartphone X", price: 500, image: phone, rating: 4.5, reviews: 120, isNew: true, discount: 10 },
    { id: 6, name: "Smartphone Pro", price: 500, image: phone, rating: 4.5, reviews: 120, isNew: true, discount: 10 },

    { id: 2, name: "Laptop Z", price: 1200, image: laptop, rating: 4.8, reviews: 80, isNew: false, discount: 15 },
    { id: 7, name: "Laptop Ultra", price: 1200, image: laptop, rating: 4.8, reviews: 80, isNew: false, discount: 15 },

    { id: 3, name: "Smart Watch Alpha", price: 200, image: smartwatch, rating: 4.2, reviews: 60, isNew: true, discount: 0 },
    { id: 8, name: "Smart Watch Beta", price: 200, image: smartwatch, rating: 4.2, reviews: 60, isNew: true, discount: 0 },

    { id: 4, name: "Jacket Classic", price: 200, image: jacket, rating: 4.1, reviews: 50, isNew: false, discount: 20 },
    { id: 9, name: "Jacket Modern", price: 200, image: jacket, rating: 4.1, reviews: 50, isNew: false, discount: 20 },

    { id: 5, name: "Shoes Runner", price: 200, image: shoes, rating: 4.3, reviews: 40, isNew: false, discount: 5 },
    { id: 10, name: "Shoes Trainer", price: 200, image: shoes, rating: 4.3, reviews: 40, isNew: false, discount: 5 },
  ];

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
    boxShadow: theme === "dark" ? "0 4px 15px rgba(0,0,0,0.6)" : "0 4px 12px rgba(0,0,0,0.1)",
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
    e.currentTarget.style.boxShadow = theme === "dark" ? "0 4px 15px rgba(0,0,0,0.6)" : "0 4px 12px rgba(0,0,0,0.1)";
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
          >
            {/* Badges */}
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
              style={{ width: "180px", height: "180px", borderRadius: "10px", objectFit: "cover" }}
            />
            <h3 style={{ fontWeight: "bold", margin: "5px 0" }}>{product.name}</h3>

            {/* Rating */}
            <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "14px" }}>
              <span style={{ color: "#FFD700" }}>★</span>
              <span>{product.rating}</span>
              <span style={{ color: "#888" }}>({product.reviews})</span>
            </div>

            {/* Pricing */}
            <div style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "5px" }}>
              <span style={{ fontWeight: "bold" }}>${product.price}</span>
              {product.discount > 0 && (
                <span style={{ textDecoration: "line-through", color: "#888" }}>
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
