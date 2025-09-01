 import React from "react";
import "./ProductOptions.css";

const ProductOptions = () => {
  return (
    <div className="product-options">
      {/* Size Selection */}
      <div className="size-selector">
        <h4>Select Size</h4>
        <div className="size-options">
          <button className="size-btn active">125g</button>
          <button className="size-btn">250g</button>
          <button className="size-btn">500g</button>
        </div>
      </div>

      {/* Purchase Type Selection */}
      <div className="purchase-selector">
        <h4>Purchase Type</h4>
        <div className="purchase-options">
          <button className="purchase-btn active">One-time purchase</button>
          <button className="purchase-btn">
            Subscription (Save 20%)
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductOptions;
