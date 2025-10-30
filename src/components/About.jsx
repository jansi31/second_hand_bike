import React, { useState, useEffect, useRef } from "react";
import "./AboutSection.css";
import bikeBanner from "../assets/bike2.jpg";
import Footer from "./Footer";

function AboutSection() {
  const [bikes, setBikes] = useState(0);
  const [sellers, setSellers] = useState(0);
  const [cities, setCities] = useState(0);
  const sectionRef = useRef(null);
  const [countStarted, setCountStarted] = useState(false);

  // Intersection Observer to trigger count
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setCountStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  // Count-up animation
  useEffect(() => {
    if (!countStarted) return;

    const endValues = { bikes: 1000, sellers: 500, cities: 50 };
    const duration = 2000;
    const intervalTime = 20;
    const steps = Math.floor(duration / intervalTime);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      setBikes(Math.min(Math.floor((endValues.bikes / steps) * step), endValues.bikes));
      setSellers(Math.min(Math.floor((endValues.sellers / steps) * step), endValues.sellers));
      setCities(Math.min(Math.floor((endValues.cities / steps) * step), endValues.cities));

      if (step >= steps) clearInterval(interval);
    }, intervalTime);

    return () => clearInterval(interval);
  }, [countStarted]);

  return (
    <>
      <section ref={sectionRef} id="about" className="about">
        {/* Header */}
        <div className="about-header fade-in">
          <img src={bikeBanner} alt="About SpinZone" className="about-banner" />
          <div className="about-overlay zoom-in">
            <h2>About <span className="highlight">SpinZone</span></h2>
            <p>
              SpinZone is a trusted marketplace for second-hand bikes. We connect
              buyers and sellers with a transparent and secure platform.
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mission-vision slide-up">
          <div className="mission">
            <div className="icon-box">
              <i className="fas fa-bullseye"></i>
            </div>
            <h3>Our Mission</h3>
            <p>To make quality pre-owned bikes accessible to everyone while promoting sustainable transportation.</p>
          </div>
          <div className="vision">
            <div className="icon-box">
              <i className="fas fa-eye"></i>
            </div>
            <h3>Our Vision</h3>
            <p>To become India's most trusted platform for bicycle enthusiasts and eco-conscious commuters.</p>
          </div>
        </div>

        {/* Stats */}
        <div className="about-stats">
          <div className="stat bounce-in">
            <div className="stat-icon">
              <i className="fas fa-bicycle"></i>
            </div>
            <h3>{bikes.toLocaleString()}+</h3>
            <p>Bikes Sold</p>
          </div>
          <div className="stat bounce-in delay-1">
            <div className="stat-icon">
              <i className="fas fa-user-check"></i>
            </div>
            <h3>{sellers.toLocaleString()}+</h3>
            <p>Trusted Sellers</p>
          </div>
          <div className="stat bounce-in delay-2">
            <div className="stat-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <h3>{cities.toLocaleString()}+</h3>
            <p>Cities Reached</p>
          </div>
        </div>

        {/* Values */}
        <div className="values-section">
          <h3>Our Core Values</h3>
          <div className="values-container">
            <div className="value-card flip-in">
              <div className="value-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h4>Trust & Safety</h4>
              <p>Every bike is verified for quality and authenticity.</p>
            </div>
            <div className="value-card flip-in delay-1">
              <div className="value-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h4>Transparency</h4>
              <p>Clear pricing and honest descriptions for every listing.</p>
            </div>
            <div className="value-card flip-in delay-2">
              <div className="value-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h4>Sustainability</h4>
              <p>Promoting eco-friendly transportation through bike reuse.</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="company-history slide-up">
          <h3>Our Journey</h3>
          <div className="timeline">
            <div className="timeline-item left fade-in">
              <div className="timeline-content">
                <span className="year">2018</span>
                <p>SpinZone was founded with a vision to make pre-owned bikes accessible.</p>
              </div>
            </div>
            <div className="timeline-item right fade-in delay-1">
              <div className="timeline-content">
                <span className="year">2020</span>
                <p>Expanded to 50+ cities across India with 1000+ verified sellers.</p>
              </div>
            </div>
            <div className="timeline-item left fade-in delay-2">
              <div className="timeline-content">
                <span className="year">2023</span>
                <p>Reached 5000+ bike sales and built a strong customer community.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Preview */}
        <div className="team-preview">
          <h3>Meet Our Team</h3>
          <div className="team-container">
            <div className="team-member scale-up">
              <div className="member-image">
                <i className="fas fa-user"></i>
              </div>
              <h4>Rajesh Kumar</h4>
              <p>Founder & CEO</p>
            </div>
            <div className="team-member scale-up delay-1">
              <div className="member-image">
                <i className="fas fa-user"></i>
              </div>
              <h4>Priya Sharma</h4>
              <p>Head of Operations</p>
            </div>
            <div className="team-member scale-up delay-2">
              <div className="member-image">
                <i className="fas fa-user"></i>
              </div>
              <h4>Arun Singh</h4>
              <p>Customer Experience</p>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="about-reviews">
          <h3>What Our Customers Say</h3>
          <div className="reviews">
            <div className="review scale-up">
              <div className="stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <p>"SpinZone made buying my dream bike so easy!"</p>
              <span>- Rahul</span>
            </div>
            <div className="review scale-up delay-1">
              <div className="stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <p>"Great platform with genuine sellers."</p>
              <span>- Priya</span>
            </div>
            <div className="review scale-up delay-2">
              <div className="stars">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star-half-alt"></i>
              </div>
              <p>"I sold my bike in just 3 days. Highly recommend!"</p>
              <span>- Arjun</span>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="about-cta fade-in">
          <h3>Ready to Find Your Perfect Bike?</h3>
          <p>Join thousands of satisfied customers who found their ideal ride through SpinZone</p>
          <div className="cta-buttons">
            <button className="btnn-primary">Browse Bikes</button>
            <button className="btnn-secondary">Become a Seller</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default AboutSection;