
import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { assets } from "../../assets/frontend_assets/assets";
import { useContext, useState } from "react";
import AuthModal from "../AuthModal/AuthModal";
import { CartContextData } from "../../Context/CartContext";

function Navbar() {
  const[isModalOpen, setIsModalOpen]=useState(false)
  const {cartItems} =useContext(CartContextData)

  return (
    <nav className="navbar">

      <div className="logo">
        <img src={assets.logo} alt="" />
      </div>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink> 
        <NavLink to="/restaurant">Restaurant</NavLink>
        <NavLink to="/cart">Cart{cartItems.length}</NavLink>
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
