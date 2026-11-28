
import "./RestaurantContainer.css";
import { restaurant_list } from "../../assets/frontend_assets/assets";
import RestaurantItem from "../RestaurantItem/RestaurantItem";

const RestaurantContainer = (props) => {
    const { data } = props;

    const filteredRestaurant = restaurant_list.filter((ele) => {
        return data === "All" || ele.menuCategories === data;
    });

    return (
        <section className="restaurant-section">

            <div className="restaurant-heading">
                <span className="restaurant-tag">TOP RESTAURANTS</span>

               
            </div>

            <div className="restaurant-container">
                {filteredRestaurant.length > 0 ? (
                    filteredRestaurant.map((ele) => (
                        <RestaurantItem data={ele} key={ele.id} />
                    ))
                ) : (
                    <div className="no-restaurants">
                        <span>🍽️</span>
                        <h2>No Restaurants Found</h2>
                        <p>Try exploring another food category.</p>
                    </div>
                )}
            </div>

        </section>
    );
};

export default RestaurantContainer;
