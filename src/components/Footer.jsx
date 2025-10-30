import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          
          {/* Logo + tagline */}
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-spinner"></div>
              <span>Spin<span>Zone</span></span>
            </div>
            <p>Your trusted marketplace for quality second-hand bikes.</p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#bikes">Bikes</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Shipping</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">Warranty</a></li>
            </ul>
          </div>

          {/* Address + Social Media */}
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p>123 Cycling Street, Bike City, BC 12345</p>
            <p>Email: info@spinz.one</p>
            <p>Phone: +1 (555) 123-4567</p>
            <div className="social-icons">
              <a href="#" className="social-icon"><FaFacebookF /></a>
              <a href="#" className="social-icon"><FaInstagram /></a>
              <a href="#" className="social-icon"><FaTwitter /></a>
              <a href="#" className="social-icon"><FaYoutube /></a>
            </div>
          </div>

        </div>

        {/* Footer bottom */}
        <div className="footer-bottom">
          <p>&copy; 2023 SpinZone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
