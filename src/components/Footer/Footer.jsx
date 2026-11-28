
import React from "react";
import "./Footer.css";
import { NavLink } from "react-router-dom";
import { assets } from "../../assets/frontend_assets/assets";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <img src={assets.logo} alt="Logo" />

          <p>
            Delicious food, delivered fresh to your doorstep.
            Explore your favourite restaurants and enjoy
            amazing meals with every order.
          </p>

          <div className="footer-social">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/restaurant">Restaurants</NavLink>
          <NavLink to="/cart">My Cart</NavLink>
          <NavLink to="/profile">My Profile</NavLink>
        </div>

        {/* Food Categories */}
        <div className="footer-links">
          <h3>Food Categories</h3>
          <a href="/restaurant">Biryani</a>
          <a href="/restaurant">Pizza</a>
          <a href="/restaurant">Momos</a>
          <a href="/restaurant">Ice Cream</a>
          <a href="/restaurant">Rolls</a>
        </div>

        {/* Contact Section */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>📍 Kolkata, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ support@foodie.com</p>
          <p>🕒 10:00 AM - 11:00 PM</p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© 2026 Foodie. All Rights Reserved.</p>
        <p>Made with ❤️ for food lovers</p>
      </div>

    </footer>
  );
};

export default Footer;
