
import "./MenuContainer.css";
import { menu_list } from "../../assets/frontend_assets/assets";

const MenuContainer = (props) => {
  const { data: { category, setCategory } } = props;

  return (
    <section className="menu-section">

      <div className="menu-heading">
        <span className="menu-tag">DISCOVER OUR MENU</span>

        <h1>
          Explore Our <span>Delicious Food</span>
        </h1>

        <p>
          From delicious starters to mouth-watering meals,
          discover something special for every craving.
        </p>
      </div>

      <div className="menu-container">
        {menu_list.map((ele, index) => {
          return (
            <div
              className={`menu-item ${category === ele.menu_name ? "selected" : ""}`}
              key={index}
              onClick={() => setCategory(ele.menu_name)}
            >
              <div className="menu-image">
                <img src={ele.menu_image} alt={ele.menu_name} />
              </div>

              <h2>{ele.menu_name}</h2>
            </div>
          );
        })}
      </div>

    </section>
  );
};

export default MenuContainer;
