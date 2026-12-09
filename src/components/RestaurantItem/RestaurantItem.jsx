
import { useNavigate } from "react-router-dom";
import "./RestaurantItem.css";
import { Star } from "lucide-react";

const RestaurantItem = ({ data }) => {
  const navigate=useNavigate()

  const {
    id,
    name,
    image,
    cuisines,
    rating,
    deliveryTime,
    priceForTwo,
    location,
    offer,
    featured
  } = data;

  return (
   
     <div className="restaurant-card" onClick={()=>navigate(`/restaurant/${id}`)}>

      <div className="restaurant-image">

        <img src={image} alt={name} />

        {offer && (
          <span className="restaurant-offer">
            {offer}
          </span>
        )}

        {featured && (
          <span className="featured-badge">
            FEATURED
          </span>
        )}

      </div>

      <div className="restaurant-details">

        <div className="restaurant-title">
          <h2>{name}</h2>

          <span className="restaurant-rating">
                        <Star size={14} />
{rating}
          </span>
        </div>

        <p className="restaurant-cuisines">
          {cuisines.join(" • ")}
        </p>

        <div className="restaurant-meta">

          <span>
            <i className="fa-regular fa-clock"></i>
            {deliveryTime}
          </span>

          <span>
            ₹{priceForTwo} for two
          </span>

        </div>

        <div className="restaurant-location">
          <i className="fa-solid fa-location-dot"></i>
          {location}
        </div>

      </div>

    </div>
  );
};

export default RestaurantItem;
