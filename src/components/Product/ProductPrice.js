 import React from "react";
import "./ProductPrice.css";

const ProductPrice = () => {
  return (
    <div className="product-price">
      <div className="price-info">
        <span className="current-price">₹499</span>
        <span className="old-price">₹699</span>
        <span className="discount">25% OFF</span>
      </div>

      <div className="action-buttons">
        <button className="add-to-cart">Add to Cart</button>
        <button className="buy-now">Buy Now</button>
      </div>
    </div>
  );
};

export default ProductPrice;
