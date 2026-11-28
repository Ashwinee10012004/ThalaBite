
import "./RestaurantFilter.css";

const RestaurantFilter = (props) => {
  const { data: { activeFilter, setActiveFilter } } = props;

  let filterButtons = [
    { label: "All", value: "All" },
    { label: "Veg", value: "Veg" },
    { label: "Non-Veg", value: "Non-Veg" },
    { label: "Offers", value: "Offers" },
    { label: "Both", value: "Both" }
  ];

  return (
    <section className="filter-container">

      <div className="filter-heading">
        <h2>Explore Restaurants</h2>
        <p>Find your favourite food and restaurants.</p>
      </div>

      <div className="filter-buttons">
        {filterButtons.map((ele) => {
          return (
            <button
              key={ele.label}
              className={activeFilter === ele.value ? "active" : ""}
              onClick={() => setActiveFilter(ele.value)}
            >
              {ele.label}
            </button>
          );
        })}
      </div>

    </section>
  );
};

export default RestaurantFilter;
