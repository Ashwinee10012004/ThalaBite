
import "./Hero.css";
import { assets } from "../../assets/frontend_assets/assets";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate()
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="welcome">Welcome to Thalabite</p>

        <h1>
          Delicious Food,
          <span> Delightful Mood!</span>
        </h1>

        <p className="hero-description">
          Experience the taste of happiness with every bite.
          Fresh ingredients, amazing flavors and food made with love.
        </p>

        <div className="hero-buttons">
          <button className="order-btn">
            Order Now →
          </button>

          <button className="menu-btn" onClick={() => navigate("/restaurant")}>
            Explore More
          </button>
        </div>

        <div className="hero-features">
          <div>Fresh Food</div>
          <div>Hygienic</div>
          <div>Fast Delivery</div>
        </div>

      </div>

      <div className="hero-image">
        <img
          src={assets.hero}
          alt="Delicious Indian food"
        />
      </div>

    </section>
  );
}

export default Hero;
