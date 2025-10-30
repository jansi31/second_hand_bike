import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/Hero";
import FeaturedBikes from "./components/Features";
import BrandsSection from "./components/BrandsSection";
import AboutSection from "./components/About";
import ServicesSection from "./components/ServicesSection";
import ContactSection from "./components/Contact";
import Footer from "./components/Footer";
import AllBikes from "./components/AllBikes"; // 🚴 new page
import bikes from "./data/bikes"; // centralized data

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <FeaturedBikes bikes={bikes} />
              <BrandsSection />
             
              <Footer />
            </>
          }
        />

        {/* All Bikes Page */}
        <Route path="/allbikes" element={<AllBikes bikes={bikes} />} />
      </Routes>
    </Router>
  );
}

export default App;
