
import { useParams } from "react-router-dom";
import { restaurant_list,food_list } from "../../assets/frontend_assets/assets.js";
import "./RestaurantDetails.css";
import { useContext } from "react";
import { CartContextData } from "../../Context/CartContext";

import {
  Star,
  Clock3,
  IndianRupee,
  MapPin,
  Plus
} from "lucide-react";

const RestaurantDetails = () => {
  const { id } = useParams();
  const { addToCart,decreaseQuantity,cartItems } = useContext(CartContextData);

  const restaurant = restaurant_list.find(
    (item) => item.id === Number(id)
  );

  const menuItems = food_list.filter(
    (item) => item.restaurantId === Number(id)
  );

  if (!restaurant) {
    return <h2 className="rd-not-found">Restaurant not found</h2>;
  }

  return (
    <div className="rd-page">

      {/* Restaurant Hero */}
      <section className="rd-hero">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="rd-hero-image"
        />

        <div className="rd-hero-overlay">
          <span className="rd-offer">{restaurant.offer}</span>
          <h1>{restaurant.name}</h1>
          <p>{restaurant.cuisines?.join(" • ")}</p>
        </div>
      </section>

      {/* Restaurant Information */}
      <section className="rd-info">

        <div className="rd-info-item">
          <span className="rd-info-icon">
            <Star size={23} />
          </span>
          <div>
            <h4>{restaurant.rating}</h4>
            <p>Rating</p>
          </div>
        </div>

        <div className="rd-info-item">
          <span className="rd-info-icon">
            <Clock3 size={23} />
          </span>
          <div>
            <h4>{restaurant.deliveryTime}</h4>
            <p>Delivery Time</p>
          </div>
        </div>

        <div className="rd-info-item">
          <span className="rd-info-icon">
            <IndianRupee size={23} />
          </span>
          <div>
            <h4>{restaurant.priceForTwo}</h4>
            <p>Price for Two</p>
          </div>
        </div>

        <div className="rd-info-item">
          <span className="rd-info-icon">
            <MapPin size={23} />
          </span>
          <div>
            <h4>{restaurant.location}</h4>
            <p>Location</p>
          </div>
        </div>

      </section>

      {/* Food Menu */}
      <section className="rd-menu-section">

        <div className="rd-menu-heading">
          <p>FRESH AND DELICIOUS</p>
          <h2>Explore Our <span>Menu</span></h2>
          <div className="rd-heading-line"></div>
        </div>

        {menuItems.length > 0 ? (
          <div className="rd-food-list">

            {menuItems.map((item) => (
              <article className="rd-food-card" key={item.id}>

                <div className="rd-food-visual">
                  <img src={item.image} alt={item.name} />

                  {item.category && (
                    <span className="rd-food-category">
                      {item.category}
                    </span>
                  )}

                 {
                  !cartItems[item.id]?
                   <button
                    className="rd-add-button"
                    onClick={() => addToCart(item.id)}
                  >
                    ADD <Plus size={17} />
                  </button>
                  :
                  <div>
                    <button onClick={()=> decreaseQuantity(item.id)}>-</button>
                    <span>{cartItems[item.id]}</span>
                    <button onClick={()=> addToCart(item.id)}>+</button>
                  </div>
                 }
                </div>

                <div className="rd-food-content">

                  <div className="rd-food-title-row">
                    <h3>{item.name}</h3>
                    <h4>₹{item.price}</h4>
                  </div>

                  <p>{item.description}</p>

                </div>

              </article>
            ))}

          </div>
        ) : (
          <p className="rd-empty-menu">
            No food items available for this restaurant.
          </p>
        )}

      </section>

    </div>
  );
};

export default RestaurantDetails;
