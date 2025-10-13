import React, { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Buy from "./components/Buy";
import Footer from './components/Footer';
import NotFound from "./components/404";

import CardPayment from "./components/CardPayment";
import PayPalPayment from "./components/PayPalPayment";
import MomoPayment from "./components/MomoPayment";
import BankPayment from "./components/BankPayment";
export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [theme, setTheme] = useState("dark");
  const navigate = useNavigate();

  const addToCart = (product) => setCartItems([...cartItems, product]);
  const removeFromCart = (id) => setCartItems(cartItems.filter((item) => item.id !== id));
  const handleBuyNow = () => navigate("/buy");
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  // Full page flex container
  const appStyles = {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",      // full height
    backgroundColor: theme === "dark" ? "#000" : "#f5f5f5",
    color: theme === "dark" ? "#fff" : "#000",
  };

  const navStyles = {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    padding: "15px",
    background: theme === "dark" ? "#111" : "#ddd",
  };

  return (
    <div style={appStyles}>
      <nav style={navStyles}>
        <Link to="/">Dashboard</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({cartItems.length})</Link>

        <button
          onClick={toggleTheme}
          style={{
            background: theme === "dark" ? "#fff" : "#000",
            color: theme === "dark" ? "#000" : "#fff",
            padding: "5px 10px",
            borderRadius: "5px",
          }}
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </nav>

      {/* Expand main content to fill remaining space */}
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
          <Route path="/products" element={<Products addToCart={addToCart} theme={theme} />} />
          <Route
            path="/cart"
            element={<Cart items={cartItems} onRemove={removeFromCart} onBuyNow={handleBuyNow} theme={theme} />}
          />
          <Route path="/buy" element={<Buy theme={theme} />} />
          <Route path="/buy" element={<Buy />} />
           <Route path="/payment/card" element={<CardPayment />} />
      <Route path="/payment/paypal" element={<PayPalPayment />} />
      <Route path="/payment/momo" element={<MomoPayment />} />
      <Route path="/payment/bank" element={<BankPayment />} />
<Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer/>
    </div>
  );
}
