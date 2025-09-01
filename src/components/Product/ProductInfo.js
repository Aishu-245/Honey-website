 import React from "react";
import "./ProductInfo.css";

const ProductInfo = () => {
  return (
    <div className="product-info">
      <h1 className="product-title">Organic Green Tea</h1>
      <p className="product-description">
        A refreshing blend of handpicked organic green tea leaves. 
        Rich in antioxidants and promotes overall well-being. 
        Perfect for your daily detox ritual.
      </p>

      {/* Certifications Row */}
      <div className="certifications">
        <img
          src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571745/Screenshot_2025-08-30_215627_hntfno.png"
          alt="Certification 1"
        />
        <img
          src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571702/Screenshot_2025-08-30_215609_zfa9mh.png"
          alt="Certification 2"
        />
        <img
          src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571658/Screenshot_2025-08-30_215554_yku5kc.png"
          alt="Certification 3"
        />
        <img
          src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571612/Screenshot_2025-08-30_215521_rbqlnk.png"
          alt="Certification 4"
        />
        <img
          src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571570/Screenshot_2025-08-30_215507_ww5udu.png"
          alt="Certification 5"
        />
        <img
          src="https://res.cloudinary.com/dziohm02t/image/upload/v1756571470/Screenshot_2025-08-30_215449_ogvjwo.png"
          alt="Certification 6"
        />
      </div>
    </div>
  );
};

export default ProductInfo;
