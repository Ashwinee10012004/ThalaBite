
import "./Hero.css";
import { assets } from "../../assets/frontend_assets/assets";
import { useNavigate } from "react-router-dom";
import { Clock3, ArrowRight, Heart } from "lucide-react";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">

      <div className="hero-content">

        <p className="hero-subtitle">Delicious Food,</p>

        <h1>
          Delivered
          <span>To You <Heart size={35} /></span>
        </h1>

        <p className="hero-description">
          Your favorite meals from top restaurants, delivered
          fresh and fast to your door. Enjoy delicious food
          whenever you want!
        </p>

        <div className="hero-buttons">
          <button
            className="hero-order-btn"
            onClick={() => navigate("/restaurant")}
          >
            Order Now <ArrowRight size={17} />
          </button>

          <button
            className="hero-explore-btn"
            onClick={() => navigate("/restaurant")}
          >
            Explore Menu
          </button>
        </div>

        <div className="hero-customer">
          <div className="customer-avatars">
            <span>👩🏻</span>
            <span>👨🏻</span>
            <span>👩🏽</span>
            <span>👨🏽</span>
          </div>

          <div>
            <p>10K+ Happy Customers</p>
            <span className="customer-stars">★★★★★</span>
          </div>
        </div>

      </div>

      <div className="hero-image">

        <div className="hero-image-bg"></div>

        <img
          src={assets.hero}
          alt="Fresh and delicious food"
        />

        <div className="delivery-card">
          <div className="delivery-icon">
            <Clock3 size={22} />
          </div>

          <div>
            <p>Fast Delivery</p>
            <h4>30 minutes</h4>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Hero;
