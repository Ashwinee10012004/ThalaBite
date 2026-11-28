
import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { assets } from "../../assets/frontend_assets/assets";
import { useState } from "react";
import AuthModal from "../AuthModal/AuthModal";

function Navbar() {
  const[isModalOpen, setIsModalOpen]=useState(false)

  return (
    <nav className="navbar">

      <div className="logo">
        <img src={assets.logo} alt="" />
      </div>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink> 
        <NavLink to="/restaurant">Restaurant</NavLink>
        <NavLink to="/cart">Cart</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <button id="login-btn" onClick={()=> setIsModalOpen(true)}>Login</button>

        {
          isModalOpen && <AuthModal/>
        }
      </div>

    </nav>
  );
}

export default Navbar;
