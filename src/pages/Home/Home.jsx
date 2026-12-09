
import { useState } from "react";
import "./Home.css";

import Hero from "../../components/Hero/Hero";
import MenuContainer from "../../components/Menu-list/MenuContainer";
import RestaurantContainer from "../../components/RestaurantContainer/RestaurantContainer";

const Home = () => {
  const [category, setCategory] = useState("All");

  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="home-hero">
        <Hero />
      </section>

      {/* Food Categories */}
      <section className="home-menu">
        <MenuContainer
          data={{ category, setCategory }}
        />
      </section>

      {/* Restaurant Collection */}
      <section className="home-restaurants">
        <RestaurantContainer data={category} />
      </section>

    </main>
  );
};

export default Home;
