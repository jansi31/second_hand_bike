// Hero.jsx (updated)
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";
import bike from "../assets/bike-banner.jpg";

function HeroSection() {
  const navigate = useNavigate();
  const heroText = "Ride Your Dream Bike Today";
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(heroText.slice(0, index + 1));
      index++;
      if (index === heroText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleBrowseBikes = () => {
    navigate("/bikes");
  };

  const handleSellBike = () => {
    navigate("/sell-bike");
  };

  return (
    <section className="hero">
      {/* Background Image */}
      <img src={bike} alt="Bike" className="hero-img" />

      {/* Animated Gradient Overlay */}
      <div className="gradient-overlay"></div>

      {/* Hero Content */}
      <div className="hero-content">
        <h1>{displayedText}</h1>
        <p className="fade-in">
          Discover the perfect second-hand bike with verified quality and
          transparent pricing
        </p>
        <div className="hero-buttons fade-in" style={{ animationDelay: "1.5s" }}>
          <button className="btn-primary" onClick={handleBrowseBikes}>Browse Bikes</button>
          <button className="btn-secondary" onClick={handleSellBike}>Sell Your Bike</button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-arrow">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <span className="scroll-text">Explore More</span>
      </div>
    </section>
  );
}

export default HeroSection;