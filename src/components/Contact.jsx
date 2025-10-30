import React, { useState } from "react";
import axios from "axios";
import "./Contact.css";
import Footer from "./Footer";   // ✅ Capital letter

function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [showAnimation, setShowAnimation] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/contact", formData);
      setShowAnimation(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setShowAnimation(false), 5000);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to send message!");
    }
  };

  return (
    <>
      <section id="contact" className="contact">
        <div className="container">
          {/* --- intro --- */}
          <div className="contact-intro">
            <h2>Get in Touch with Spinz</h2>
            <p>
              Have a question, feedback, or a custom request? Our dedicated support team is here to
              assist you with anything you need. Fill out the form below or reach us through the
              contact details provided — we strive to respond within 24 hours.
            </p>
            <p>
              Stay connected with us on social media for the latest updates, promotions, and bike
              tips. Your journey to a seamless biking experience starts here!
            </p>
          </div>

          {/* --- content --- */}
          <div className="contact-content">
            <div className="contact-info">
              <h2>Contact Us</h2>
              <p>Have questions or need assistance? Reach out to our team.</p>
              <div className="contact-details">
                <div className="contact-item">
                  <h4>Email</h4>
                  <p>info@spinz.one</p>
                </div>
                <div className="contact-item">
                  <h4>Phone</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
                <div className="contact-item">
                  <h4>Address</h4>
                  <p>123 Cycling Street, Bike City, BC 12345</p>
                </div>
              </div>
              <div className="social-media">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  <a href="#" className="social-icon">FB</a>
                  <a href="#" className="social-icon">IG</a>
                  <a href="#" className="social-icon">TW</a>
                  <a href="#" className="social-icon">YT</a>
                </div>
              </div>
            </div>

            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
                <button type="submit">Send Message</button>
              </form>
            </div>
          </div>
        </div>

        {/* 🚴‍♂️ animation */}
        {showAnimation && (
          <div className="bike-animation">
            <div className="bike">
              🏍️
              <span className="smoke">✅ Message Sent Successfully!</span>
            </div>
          </div>
        )}
      </section>

      {/* ✅ Correct way */}
      <Footer />
    </>
  );
}

export default ContactSection;
