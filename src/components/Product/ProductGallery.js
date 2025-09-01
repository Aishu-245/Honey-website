 import React from "react";
import "./ProductGallery.css";

const ProductGallery = () => {
  const images = [
    "https://res.cloudinary.com/dziohm02t/image/upload/v1756572122/Screenshot_2025-08-30_215738_hhzpjb.png",
  ];

  return (
    <div className="product-gallery">
      <img
        src={images[0]}
        alt="Manuka Honey Product Gallery"
        className="gallery-full"
      />
    </div>
  );
};

export default ProductGallery;
