import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Assuming you have this CSS file

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [user, setUser] = useState(null); // Add state for logged in user

  // Check if user is logged in on component mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const openAuthModal = () => {
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  // handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLogin && formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const endpoint = isLogin ? "/api/login" : "/api/signup";
      const body = isLogin
        ? { email: formData.email, password: formData.password }
        : {
            fullname: formData.fullname,
            email: formData.email,
            password: formData.password,
          };

      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (data.success) {
        alert(data.message || (isLogin ? "Login successful" : "Signup successful"));

        // save token and user data in localStorage
        if (data.token) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
          setUser(data.user); // Update user state
        }

        closeAuthModal();
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      alert("Server error. Please try again later.");
    }
  };

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    alert('Logged out successfully');
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <div className="logo-spinner"></div>
            <Link to="/">
              <span>
                Spin<span style={{ color: "white" }}>Zone</span>
              </span>
            </Link>
          </div>

          <div className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/bikes" className="nav-link">Sell</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/services" className="nav-link">Services</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </div>
          <div className="nav-icons">
            <a href="#wishlist" className="icon"><i className="fa-solid fa-heart"></i></a>
            {user ? (
              <div className="user-profile">
                <span className="user-name">Hi, {user.fullname}</span>
                <button className="logout-btn" onClick={handleLogout}>
                  <i className="fa-solid fa-right-from-bracket"></i>
                </button>
              </div>
            ) : (
              <a href="#profile" className="icon" onClick={openAuthModal}>
                <i className="fa-solid fa-user"></i>
              </a>
            )}
          </div>

          <div className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>

      {/* Authentication Modal */}
      {isAuthModalOpen && (
        <div className="auth-modal-overlay" onClick={closeAuthModal}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <button className="auth-modal-close" onClick={closeAuthModal}>
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="auth-modal-header">
              <h2>{isLogin ? "Login" : "Sign Up"}</h2>
              <p>
                {isLogin ? "New to SpinZone?" : "Already have an account?"}
                <span onClick={() => setIsLogin(!isLogin)}>
                  {isLogin ? " Create an account" : " Login"}
                </span>
              </p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="fullname">Full Name</label>
                  <input
                    type="text"
                    id="fullname"
                    placeholder="Enter your full name"
                    value={formData.fullname}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              {isLogin && (
                <div className="form-options">
                  <label className="remember-me">
                    <input type="checkbox" /> Remember me
                  </label>
                  <a href="#forgot" className="forgot-password">
                    Forgot password?
                  </a>
                </div>
              )}

              <button type="submit" className="auth-submit-btn">
                {isLogin ? "Login" : "Create Account"}
              </button>

              <div className="auth-divider">
                <span>Or continue with</span>
              </div>

              <div className="social-auth">
                <button type="button" className="social-btn google-btn">
                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt="Google"
                    className="social-icon"
                  />
                  Continue with Google
                </button>
                <button type="button" className="social-btn facebook-btn">
                  <img
                    src="https://www.svgrepo.com/show/448224/facebook.svg"
                    alt="Facebook"
                    className="social-icon"
                  />
                  Continue with Facebook
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;