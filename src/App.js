 import React from "react";
import Header from "./components/Header";
import ProductGallery from "./components/Product/ProductGallery";
import ProductInfo from "./components/Product/ProductInfo";
import ProductOptions from "./components/Product/ProductOptions";
import ProductPrice from "./components/Product/ProductPrice";
import QuantitySelector from "./components/Product/QuantitySelector";
import AddToCartButton from "./components/Product/AddToCartButton";
import ProductBundle from "./components/Product/ProductBundle";
import ProductUsage from "./components/Product/ProductUsage";
import Reviews from "./components/Reviews/Reviews";
import DeliveryInfo from "./components/DeliveryInfo";
import UMFScale from "./components/UMFScale";
import TasteProfile from "./components/TasteProfile";
import Footer from "./components/Footer/Footer";

import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Header */}
      <Header />

      <main className="product-page">
        <section className="product-section">
          {/* Left side - Product Gallery */}
          <div className="product-left">
            <ProductGallery />
          </div>

          {/* Right side - Info + Options */}
          <div className="product-right">
            <ProductInfo />
            <ProductOptions />
            <ProductPrice />
            <QuantitySelector />
            <AddToCartButton />
            <ProductBundle />
            <ProductUsage />
          </div>
        </section>

        {/* Additional Info Sections */}
        <Reviews />
        <DeliveryInfo />
        <UMFScale />
        <TasteProfile />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;

