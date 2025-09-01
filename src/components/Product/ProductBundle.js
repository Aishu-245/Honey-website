 import React from "react";
import "./ProductBundle.css";

const ProductBundle = () => {
  return (
    <div className="product-bundle">
      <h2 className="bundle-title">Bundle & Save</h2>

      <div className="bundle-card">
        <img
          src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571830/Screenshot_2025-08-30_215701_vaflzh.png"
          alt="Product Bundle"
          className="bundle-image"
        />

        <div className="bundle-details">
          <p className="bundle-name">Green Tea Wellness Pack</p>
          <p className="bundle-price">₹799 <span className="old-price">₹999</span></p>
          <button className="bundle-button">Add Bundle</button>
        </div>
      </div>
    </div>
  );
};

export default ProductBundle;
