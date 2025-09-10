import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

export default function Header({ cartCount }) {
  return (
    <header>
      <div className="logo">🌱 Paradise Nursery</div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Plants</Link>
        <Link to="/cart" className="cart-wrapper">
          <i className="fas fa-shopping-cart"></i>
          <span className="cart-badge">{cartCount}</span>
        </Link>
      </nav>
    </header>
  );
}
