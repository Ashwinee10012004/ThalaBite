
import React from 'react';
import { useParams } from 'react-router-dom';
import { restaurant_list } from '../../assets/frontend_assets/assets';
import './RestaurantDetails.css';

const RestaurantDetails = () => {
    const { id } = useParams();

    const restaurant = restaurant_list.find((ele) => {
        return ele.id === Number(id);
    });

    if (!restaurant) {
        return <h2 className="not-found">Restaurant Not Found!</h2>;
    }

    return (
        <div className="restaurant-details">

            {/* Restaurant Image */}
            <div className="details-banner">
                <img src={restaurant.image} alt={restaurant.name} />

                {restaurant.offer && (
                    <span className="offer-tag">
                        {restaurant.offer}
                    </span>
                )}
            </div>

            {/* Restaurant Information */}
            <div className="details-content">

                <div className="details-top">
                    <div>
                        <h1>{restaurant.name}</h1>

                        <p className="cuisine">
                            {restaurant.cuisines.join(" • ")}
                        </p>
                    </div>

                    {restaurant.featured && (
                        <span className="featured-tag">
                            ★ Featured Restaurant
                        </span>
                    )}
                </div>

                {/* Restaurant Stats */}
                <div className="restaurant-stats">

                    <div className="stat-item">
                        <span className="stat-icon">★</span>
                        <div>
                            <h3>{restaurant.rating}</h3>
                            <p>Rating</p>
                        </div>
                    </div>

                    <div className="stat-item">
                        <span className="stat-icon">◷</span>
                        <div>
                            <h3>{restaurant.deliveryTime}</h3>
                            <p>Delivery Time</p>
                        </div>
                    </div>

                    <div className="stat-item">
                        <span className="stat-icon">₹</span>
                        <div>
                            <h3>₹{restaurant.priceForTwo}</h3>
                            <p>Price for Two</p>
                        </div>
                    </div>

                </div>

                {/* Additional Information */}
                <div className="restaurant-info">

                    <div className="info-item">
                        <h3>📍 Location</h3>
                        <p>{restaurant.location}</p>
                    </div>

                    <div className="info-item">
                        <h3>🍽 Food Type</h3>
                        <p>{restaurant.foodType}</p>
                    </div>

                    <div className="info-item">
                        <h3>🍕 Menu Category</h3>
                        <p>{restaurant.menuCategories}</p>
                    </div>

                    <div className="info-item">
                        <h3>🍴 Available Food Items</h3>
                        <p>{restaurant.foodItems.length} Items Available</p>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default RestaurantDetails;
