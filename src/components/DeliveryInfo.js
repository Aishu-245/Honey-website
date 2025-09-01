 import React from "react";
import "./DeliveryInfo.css";
import { Truck, RotateCcw, CreditCard } from "lucide-react"; // using lucide-react icons

const DeliveryInfo = () => {
  return (
    <div className="delivery-info">
      <h2 className="delivery-title">Delivery Information</h2>

      <div className="delivery-list">
        <div className="delivery-item">
          <Truck className="delivery-icon" />
          <p>Free delivery within <strong>3–5 business days</strong></p>
        </div>

        <div className="delivery-item">
          <CreditCard className="delivery-icon" />
          <p><strong>Cash on Delivery</strong> available</p>
        </div>

        <div className="delivery-item">
          <RotateCcw className="delivery-icon" />
          <p><strong>Easy 7-day return policy</strong></p>
        </div>
      </div>
    </div>
  );
};

export default DeliveryInfo;
