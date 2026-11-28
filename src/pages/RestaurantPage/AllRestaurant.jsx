
import { useState } from "react";
import RestaurantFilter from "../../components/RestaurantFilter/RestaurantFilter";
import "./Restaurant.css";
import { restaurant_list } from "../../assets/frontend_assets/assets";
import RestaurantItem from "../../components/RestaurantItem/RestaurantItem";

const AllRestaurant = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredRestaurant = restaurant_list.filter((ele) => {
    if (activeFilter === "All") return true;
    else if (activeFilter === "Veg") return ele.foodType === "Veg";
    else if (activeFilter === "Non-Veg") return ele.foodType === "Non-Veg";
    else if (activeFilter === "Both") return ele.foodType === "Both";
    else if (activeFilter === "Offers") return Boolean(ele.offer);
    else return false;
  });

  return (
    <div className="restaurant-page">

      <RestaurantFilter data={{ activeFilter, setActiveFilter }} />

      <div className="restaurant-heading">
        <div>
          <h2>
            {activeFilter === "All" ? "All Restaurants" :
             activeFilter === "Offers" ? "Restaurants with Offers" :
             activeFilter === "Veg" ? "Veg Restaurants" :
             activeFilter === "Non-Veg" ? "Non-Veg Restaurants" :
             "Restaurants"}
          </h2>
          <p>Discover delicious food from your favourite restaurants</p>
        </div>

        <span>{filteredRestaurant.length} Restaurants</span>
      </div>

      <section className="restaurant-list">
        {filteredRestaurant.length > 0 ? (
          filteredRestaurant.map((ele) => (
            <RestaurantItem data={ele} key={ele.id} />
          ))
        ) : (
          <div className="no-restaurant">
            <h3>No restaurants found!</h3>
            <p>Try selecting another category.</p>
          </div>
        )}
      </section>

    </div>
  );
};

export default AllRestaurant;
