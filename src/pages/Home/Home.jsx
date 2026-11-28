import { useState } from "react";
import Hero from "../../components/Hero/Hero";
import MenuContainer from "../../components/Menu-list/MenuContainer";
import RestaurantContainer from "../../components/RestaurantContainer/RestaurantContainer";

const Home = () => {
  const [category, setCategory] = useState("All")
  return (
    <div>
        <Hero/>
        <MenuContainer data={{category, setCategory}}/>
        <RestaurantContainer data={category}/>
    </div>
  )
}

export default Home