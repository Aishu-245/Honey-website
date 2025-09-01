 import React from "react";
import "./ProductUsage.css";

const ProductUsage = () => {
  return (
    <div className="product-usage">
      <h2 className="usage-title">How to Use</h2>

      <div className="usage-content">
        {/* Left side image */}
        <div className="usage-image">
          <img
            src="https://res.cloudinary.com/dziohm02t/image/upload/v1756572096/Screenshot_2025-08-30_215643_fzvxok.png"
            alt="Product Usage"
          />
        </div>

        {/* Right side text */}
        <div className="usage-text">
          <p>
            Apply a small amount of the product evenly on clean skin. Use
            circular motions for better absorption. For best results, include it
            in your daily routine.
          </p>
          <ul>
            <li>Step 1: Clean your face properly</li>
            <li>Step 2: Apply a pea-sized amount</li>
            <li>Step 3: Massage gently in circular motions</li>
            <li>Step 4: Use daily for visible results</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductUsage;
