
import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { useContext, useState } from "react";
import {
  ShoppingCart,
  UserRound,
  LogIn,
  LogOut,
  Headset
} from "lucide-react";

import AuthModal from "../AuthModal/AuthModal";
import { CartContextData } from "../../Context/CartContext";
import { AuthContextData } from "../../Context/AuthContext";

const Navbar = () => {
  const { totalItems } = useContext(CartContextData);
  const { user, logout } = useContext(AuthContextData);

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="top-bar">
        <p>Good Food, Delivered Fresh <span>♥</span></p>
        <div className="top-support">
          <Headset size={14} />
          <span>24/7 Support</span>
        </div>
      </div>

      <nav className="navbar">

        <NavLink to="/" className="nav-brand">
          <span className="brand-icon">T</span>
          <span className="brand-name">
            Thala<span>Bite</span>
            <small>FOOD & RESTAURANT</small>
          </span>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end className="nav-item">
            Home
          </NavLink>

          <NavLink to="/restaurant" className="nav-item">
            Menu
          </NavLink>

          <NavLink to="/restaurant" className="nav-item">
            Restaurants
          </NavLink>

          <NavLink to="/cart" className="nav-item">
            Offers
          </NavLink>
        </div>

        <div className="nav-actions">

          <NavLink to="/cart" className="nav-icon cart-icon">
            <ShoppingCart size={21} />
            {totalItems > 0 && (
              <span className="cart-count">{totalItems}</span>
            )}
          </NavLink>

          {user ? (
            <>
              <NavLink to="/profile" className="nav-icon">
                <UserRound size={21} />
              </NavLink>

              <button className="login-btn logout-btn" onClick={logout}>
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <button
              className="login-btn"
              onClick={() => setIsModalOpen(true)}
            >
              <LogIn size={17} />
              Login
            </button>
          )}

        </div>
      </nav>

      {isModalOpen && (
        <AuthModal onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
};

export default Navbar;
