 import React from "react";
import "./QuantitySelector.css";

const QuantitySelector = () => {
  return (
    <div className="quantity-selector">
      <button className="quantity-btn">-</button>
      <span className="quantity-value">1</span>
      <button className="quantity-btn">+</button>
    </div>
  );
};

export default QuantitySelector;
