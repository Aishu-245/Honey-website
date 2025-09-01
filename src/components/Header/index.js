 import React from "react";
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";
import "./index.css";

function Header() {
  return (
    <header className="header">
      {/* Left Button */}
      <button className="manuka-btn">Which Manuka is for me?</button>

      {/* Center Section */}
      <div className="nav-center">
        {/* Left Nav */}
        <nav className="nav-links">
          <a href="#">Shop</a>
          <a href="#">Explore</a>
        </nav>

        {/* Logo */}
        <div className="logo">
          <img
            src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571299/Header_jqwexg.jpg"
            alt="Logo"
            className="logo-icon"
          />
          <h1>NEW ZEALAND</h1>
          <h2>HONEY CO.</h2>
        </div>

        {/* Right Nav */}
        <nav className="nav-links">
          <a href="#">About</a>
          <a href="#">Rewards</a>
          <a href="#">Contact</a>
        </nav>
      </div>

      {/* Right Icons */}
      <div className="icons">
        <FaSearch className="icon" />
        <FaUser className="icon" />
        <div className="cart">
          <FaShoppingCart className="icon" />
          <span className="cart-badge">1</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
