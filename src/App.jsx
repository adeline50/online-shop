import React, { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Buy from "./components/Buy";
import Footer from "./components/Footer";
import NotFound from "./components/404";
import CardPayment from "./components/CardPayment";
import PayPalPayment from "./components/PayPalPayment";
import MomoPayment from "./components/MomoPayment";
import BankPayment from "./components/BankPayment";
import ProductDetail from "./components/ProductDetail"; // ✅ New component

import logoImg from "./assets/logo.png";

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [theme, setTheme] = useState("dark");
  const navigate = useNavigate();

  const addToCart = (product) => setCartItems([...cartItems, product]);
  const removeFromCart = (id) => setCartItems(cartItems.filter((item) => item.id !== id));
  const handleBuyNow = () => navigate("/buy");
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  // ✅ Handle double-click navigation
  const handleViewProduct = (product) => {
    navigate(`/products/${product.id}`, { state: { product } });
  };

  const appStyles = {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    backgroundColor: theme === "dark" ? "#000" : "#f5f5f5",
    color: theme === "dark" ? "#fff" : "#000",
  };

  const navStyles = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 30px",
    background: theme === "dark" ? "#111" : "#ddd",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  };

  const linkStyles = {
    textDecoration: "none",
    color: theme === "dark" ? "#fff" : "#000",
    margin: "0 10px",
    fontWeight: "bold",
  };

  return (
    <div style={appStyles}>
      {/* Header / Nav */}
      <nav style={navStyles}>
        <img
          src={logoImg}
          alt="Logo"
          style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "2px solid #fff",
            boxShadow: "0 3px 8px rgba(0,0,0,0.3)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center" }}>
          <Link to="/" style={linkStyles}>Dashboard</Link>
          <Link to="/products" style={linkStyles}>Products</Link>
          <Link to="/cart" style={linkStyles}>Cart ({cartItems.length})</Link>

          <button
            onClick={toggleTheme}
            style={{
              background: theme === "dark" ? "#fff" : "#000",
              color: theme === "dark" ? "#000" : "#fff",
              padding: "5px 10px",
              borderRadius: "5px",
              marginLeft: "10px",
              cursor: "pointer",
            }}
          >
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "20px" }}>
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                addToCart={addToCart}
                items={cartItems}
                onRemove={removeFromCart}
                onBuyNow={handleBuyNow}
                theme={theme}
              />
            }
          />
          <Route
            path="/products"
            element={<Products addToCart={addToCart} onView={handleViewProduct} theme={theme} />}
          />
          <Route
            path="/products/:id"
            element={<ProductDetail theme={theme} addToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={<Cart items={cartItems} onRemove={removeFromCart} onBuyNow={handleBuyNow} theme={theme} />}
          />
          <Route path="/buy" element={<Buy theme={theme} />} />
          <Route path="/payment/card" element={<CardPayment />} />
          <Route path="/payment/paypal" element={<PayPalPayment />} />
          <Route path="/payment/momo" element={<MomoPayment />} />
          <Route path="/payment/bank" element={<BankPayment />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
