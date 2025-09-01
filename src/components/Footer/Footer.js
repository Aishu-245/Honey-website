 import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section - Logo & About */}
        <div className="footer-about">
          <img
            src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571830/Screenshot_2025-08-30_215701_vaflzh.png"
            alt="Brand Logo"
            className="footer-logo"
          />
          <p className="footer-description">
            Premium Manuka Honey straight from New Zealand, crafted with care
            and certified for purity.
          </p>
        </div>

        {/* Middle Section - Navigation */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#products">Products</a></li>
            <li><a href="#bundles">Bundles</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Right Section - Certifications */}
        <div className="footer-certifications">
          <h4>Certifications</h4>
          <div className="cert-images">
            <img
              src="https://res.cloudinary.com/dziohm02t/image/upload/v1756572096/Screenshot_2025-08-30_215643_fzvxok.png"
              alt="Certification"
            />
            <img
              src="https://via.placeholder.com/80x40.png?text=ISO"
              alt="Certification"
            />
            <img
              src="https://via.placeholder.com/80x40.png?text=Organic"
              alt="Certification"
            />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Manuka Honey. All rights reserved.</p>
        <div className="social-links">
          <a href="#"><i className="fab fa-facebook"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
