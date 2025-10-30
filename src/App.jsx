// App.js (updated)
import "@fortawesome/fontawesome-free/css/all.min.css";
import React, { useState } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import HeroSection from "./components/Hero";
import FeaturedBikes from "./components/Features";
import BrandsSection from "./components/BrandsSection";
import ContactSection from "./components/Contact";
import Footer from "./components/Footer";
import BikePage from "./components/BikePage";
import SellBikeForm from "./components/SellBikeForm";
import About from "./components/About"; // Import the About component
import ServicesSection from "./components/ServicesSection"; // Import the ServicesSection component

function App() {
  const [bikes, setBikes] = useState([]);

  const handleAddBike = (newBike) => {
    const existingBikes = JSON.parse(localStorage.getItem("bikesList") || "[]");
    const updatedBikes = [...existingBikes, newBike];
    localStorage.setItem("bikesList", JSON.stringify(updatedBikes));
    setBikes(updatedBikes);
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <FeaturedBikes onAddBike={handleAddBike} />
               {/* Added ServicesSection to home page */}
              <BrandsSection />
               {/* Assuming you want this on home page too */}
              <Footer />
            </>
          }
        />
        <Route path="/bikes" element={<BikePage />} />
        <Route
          path="/sell-bike"
          element={<SellBikeForm onAddBike={handleAddBike} />}
        />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<ServicesSection />} /> {/* Dedicated Services page */}
        <Route path="/contact" element={<ContactSection />} /> {/* Dedicated Contact page if needed */}
      </Routes>
    </Router>
  );
}

export default App;