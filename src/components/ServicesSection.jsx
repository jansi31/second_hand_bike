import { useState, useEffect } from 'react';
import "./Services.css";
import Footer from "./Footer";

function ServicesSection() {
  const services = [
    { 
      title: "Bike Verification", 
      description: "Our experts verify every bike for quality and accuracy.",
      details: "Comprehensive 50-point inspection process",
      time: "30-45 minutes",
      features: ["Frame inspection", "Engine diagnostics", "History verification", "Test drive report"],
      price: "From $49"
    },
    { 
      title: "Secure Transactions", 
      description: "We provide secure payment options for both buyers and sellers.",
      details: "Escrow payment protection & fraud prevention",
      time: "Instant processing",
      features: ["Escrow protection", "Identity verification", "Fraud monitoring", "Money-back guarantee"],
      price: "From $29"
    },
    { 
      title: "Delivery Service", 
      description: "We offer delivery options for your convenience.",
      details: "Nationwide shipping with tracking",
      time: "2-5 business days",
      features: ["Nationwide coverage", "Real-time tracking", "White-glove service", "Insurance included"],
      price: "From $79"
    },
    { 
      title: "Warranty Options", 
      description: "Optional warranty packages available for added peace of mind.",
      details: "6-36 month coverage plans",
      time: "Activation in 24h",
      features: ["Flexible terms", "Comprehensive coverage", "Network of repair shops", "24/7 support"],
      price: "From $99/year"
    }
  ];

  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section id="services" className="services">
        <div className="container">
          <div className="services-header">
            <h2>Premium Bike Services</h2>
            <p className="services-subtitle">Experience end-to-end solutions for buying and selling bikes with confidence</p>
            <div className="header-decoration">
              <div className="decoration-line"></div>
              <div className="decoration-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 20V14H14V20H10Z" stroke="#3498db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4 14H20" stroke="#3498db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5 10H19" stroke="#3498db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6 6H18" stroke="#3498db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="decoration-line"></div>
            </div>
          </div>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="card-corner"></div>
                <div className="service-icon">
                  {index === 0 && (
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="40" cy="40" r="38" stroke="#3498db" strokeWidth="4"/>
                      <path d="M25 40C25 31.7157 31.7157 25 40 25C48.2843 25 55 31.7157 55 40C55 48.2843 48.2843 55 40 55C31.7157 55 25 48.2843 25 40Z" stroke="#3498db" strokeWidth="4"/>
                      <circle cx="40" cy="40" r="10" fill="#3498db"/>
                      <path d="M40 20V25" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                      <path d="M40 55V60" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                      <path d="M20 40H25" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                      <path d="M55 40H60" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                      <path d="M28 28L32 32" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                      <path d="M48 48L52 52" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                      <path d="M28 52L32 48" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                      <path d="M48 32L52 28" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                    </svg>
                  )}
                  {index === 1 && (
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="20" y="30" width="40" height="30" rx="4" stroke="#3498db" strokeWidth="4"/>
                      <rect x="25" y="40" width="30" height="12" rx="2" fill="#3498db" fillOpacity="0.2" stroke="#3498db" strokeWidth="2"/>
                      <circle cx="40" cy="25" r="5" stroke="#3498db" strokeWidth="4"/>
                      <path d="M30 30V20H50V30" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                      <path d="M35 46H45" stroke="#3498db" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                  )}
                  {index === 2 && (
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 50H70" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                      <rect x="15" y="30" width="50" height="20" rx="4" stroke="#3498db" strokeWidth="4"/>
                      <circle cx="25" cy="50" r="8" stroke="#3498db" strokeWidth="4"/>
                      <circle cx="55" cy="50" r="8" stroke="#3498db" strokeWidth="4"/>
                      <path d="M30 30V20" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                      <path d="M50 30V20" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                      <path d="M25 20H55" stroke="#3498db" strokeWidth="4" strokeLinecap="round"/>
                      <circle cx="40" cy="20" r="4" fill="#3498db"/>
                    </svg>
                  )}
                  {index === 3 && (
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M40 15L50 25H30L40 15Z" stroke="#3498db" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                      <rect x="20" y="25" width="40" height="40" rx="4" stroke="#3498db" strokeWidth="4"/>
                      <path d="M30 40H50" stroke="#3498db" strokeWidth="3" strokeLinecap="round"/>
                      <path d="M30 50H50" stroke="#3498db" strokeWidth="3" strokeLinecap="round"/>
                      <path d="M35 35V55" stroke="#3498db" strokeWidth="3" strokeLinecap="round"/>
                      <path d="M45 35V55" stroke="#3498db" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                  )}
                </div>
                
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                
                <div className="service-details">
                  <p>{service.details}</p>
                  <div className="service-time">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="9" stroke="#5a6c7d" strokeWidth="2"/>
                      <path d="M12 7V12L15 15" stroke="#5a6c7d" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <span>{service.time}</span>
                  </div>
                </div>
                
                <div className="service-features">
                  <h4>What's Included:</h4>
                  <ul>
                    {service.features.map((feature, i) => (
                      <li key={i}>
                        <span className="feature-check">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20 6L9 17L4 12" stroke="#27ae60" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                
                
                <button className="service-button">
                  <span>Learn More</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>
          
          <div className="features-showcase">
            <div className="showcase-content">
              <h3>Why Choose Our Services?</h3>
              <div className="feature-tabs">
                <div className={`feature-tab ${activeFeature === 0 ? 'active' : ''}`}>
                  <h4>Expert Verification</h4>
                  <p>Our certified mechanics perform comprehensive inspections using specialized tools and diagnostics.</p>
                </div>
                <div className={`feature-tab ${activeFeature === 1 ? 'active' : ''}`}>
                  <h4>Secure Payments</h4>
                  <p>Bank-level encryption and escrow services protect your transactions from start to finish.</p>
                </div>
                <div className={`feature-tab ${activeFeature === 2 ? 'active' : ''}`}>
                  <h4>Nationwide Delivery</h4>
                  <p>Professional logistics partners ensure safe and timely delivery anywhere in the country.</p>
                </div>
                <div className={`feature-tab ${activeFeature === 3 ? 'active' : ''}`}>
                  <h4>Comprehensive Warranty</h4>
                  <p>Flexible warranty options that cover both parts and labor at certified service centers.</p>
                </div>
              </div>
            </div>
            <div className="showcase-visual">
              <div className="visual-container">
                <div className={`visual-item ${activeFeature === 0 ? 'active' : ''}`}>
                  <svg width="160" height="160" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="40" cy="40" r="38" stroke="white" strokeWidth="4"/>
                    <path d="M25 40C25 31.7157 31.7157 25 40 25C48.2843 25 55 31.7157 55 40C55 48.2843 48.2843 55 40 55C31.7157 55 25 48.2843 25 40Z" stroke="white" strokeWidth="4"/>
                    <circle cx="40" cy="40" r="10" fill="white"/>
                    <path d="M40 20V25" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                    <path d="M40 55V60" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                    <path d="M20 40H25" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                    <path d="M55 40H60" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className={`visual-item ${activeFeature === 1 ? 'active' : ''}`}>
                  <svg width="160" height="160" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="20" y="30" width="40" height="30" rx="4" stroke="white" strokeWidth="4"/>
                    <rect x="25" y="40" width="30" height="12" rx="2" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="2"/>
                    <circle cx="40" cy="25" r="5" stroke="white" strokeWidth="4"/>
                    <path d="M30 30V20H50V30" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className={`visual-item ${activeFeature === 2 ? 'active' : ''}`}>
                  <svg width="160" height="160" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 50H70" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                    <rect x="15" y="30" width="50" height="20" rx="4" stroke="white" strokeWidth="4"/>
                    <circle cx="25" cy="50" r="8" stroke="white" strokeWidth="4"/>
                    <circle cx="55" cy="50" r="8" stroke="white" strokeWidth="4"/>
                    <path d="M30 30V20" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                    <path d="M50 30V20" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                    <path d="M25 20H55" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className={`visual-item ${activeFeature === 3 ? 'active' : ''}`}>
                  <svg width="160" height="160" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M40 15L50 25H30L40 15Z" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="20" y="25" width="40" height="40" rx="4" stroke="white" strokeWidth="4"/>
                    <path d="M30 40H50" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                    <path d="M30 50H50" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                    <path d="M35 35V55" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                    <path d="M45 35V55" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          <div className="stats-section">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Bikes Verified</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Customer Satisfaction</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Cities Covered</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support Available</div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default ServicesSection;