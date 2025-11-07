import React from "react";
import "./Navbar.css";

const Navbar = ({ currentPage, onNavigate, cartItemCount }) => {
  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => onNavigate("landing")}>
        <h1 className="logo-title">Paradise Nursery</h1>
        <p className="logo-subtitle">Where Green Meets Serenity</p>
      </div>

      <div className="nav-links">
        <button
          className={`nav-link ${currentPage === "landing" ? "active" : ""}`}
          onClick={() => onNavigate("landing")}
        >
          Home
        </button>

        <button
          className={`nav-link ${currentPage === "products" ? "active" : ""}`}
          onClick={() => onNavigate("products")}
        >
          Plants
        </button>

        <button
          className="cart-icon nav-link"
          onClick={() => onNavigate("cart")}
        >
          🛒 Cart ({cartItemCount})
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
