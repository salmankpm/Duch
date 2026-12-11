import React, { useState } from "react";
import "./Hero.css";
import bgImage from "../../assets/bg.png";
import { useCart } from "../../context/cartContext";

const SIZES = ["S", "M", "L", "XL"];
const COLORS = ["MATTE", "SILVER"];

const Hero = () => {
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("SILVER");
  const { addToCart, openCart } = useCart();

  const handleHeroAddToCart = () => {
    addToCart({
      id: "hero-artic-01",
      name: "COLLECTION ARTIC 01™",
      price: 899,
      image: bgImage,
      category: "Series 01",
      size: selectedSize,
      color: selectedColor,
    });
    openCart();
  };

  return (
    <section className="hero">
      <div className="hero-background">
        <img src={bgImage} alt="Arctic Mountain" />
        <div className="overlay"></div>
      </div>

      <div className="hero-content">
        <div className="hero-left">
          <p className="series-tag">// SERIES: STAGES 01 // ARTIC</p>
          <h1 className="main-title">COLLECTION <br /> ARTIC 01™</h1>

          <div className="product-options">
            <div className="option-group">
              <label>Size</label>
              <div className="values">
                {SIZES.map((size) => (
                  <span
                    key={size}
                    className={
                      selectedSize === size ? "active-underline" : "inactive"
                    }
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
            <div className="option-group">
              <label>Colour</label>
              <div className="values">
                {COLORS.map((color) => (
                  <span
                    key={color}
                    className={
                      selectedColor === color ? "active-underline" : "inactive"
                    }
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="purchase-area">
            <button
              type="button"
              className="add-btn"
              onClick={handleHeroAddToCart}
              aria-label="Add featured product to cart"
            >
              ↗
            </button>
            <div className="price-info">
              <span className="label">Add to Cart</span>
              <span className="price">₹899</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="glass-preview">
            <img src={bgImage} alt="Thumbnail" />
            <div className="pagination">01 — 07</div>
          </div>
        </div>
      </div>

      <div className="social-footer">
        <span>IG</span>
        <span>FB</span>
        <span>TW</span>
      </div>
    </section>
  );
};

export default Hero;