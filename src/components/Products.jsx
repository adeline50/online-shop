import React from "react";
import phone from "../assets/smartphone.jpg";
import laptop from "../assets/laptop.jpg";
import smartwatch from "../assets/smartwatch.jpg";

export default function Products({ addToCart, theme }) {
  const products = [
    { id: 1, name: "Smartphone", price: 500, image: phone },
    { id: 2, name: "Laptop", price: 1200, image: laptop },
    { id: 3, name: "Smart Watch", price: 200, image: smartwatch },
  ];

  const productCardStyle = {
    background: theme === "dark" ? "#111" : "#e0e0e0",
    color: theme === "dark" ? "#fff" : "#000",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    width: "220px",
    flexShrink: 0,
    
  };

  return (
    <div>
      <h2>Available Products</h2>
      <div
        style={{
          display: "flex",
          gap: "20px",
          overflowX: "auto", // scroll if not enough width
          padding: "10px 0",
        }}
      >
        {products.map((product) => (
          <div key={product.id} style={productCardStyle}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "180px", height: "180px", borderRadius: "10px" }}
            />
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
