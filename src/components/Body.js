import RestaurantCard from "./RestaurantCard";
import restaurantList from "../utils/mockData";
import { useEffect, useState }  from "react";

const Body = () => {

  const [restaurants, setRestaurants] = useState(restaurantList);

  useEffect(() => {
    fetchData();
  },[]);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=23.0301227&lng=72.5178289&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );
    // const data = await fetch(
    //   "https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=23.0301227&lng=72.5178289&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    // );

    const json = await data.json();

    console.log(json);

  }

  return (
    <div className="body">
      <div className="filter-btn-container">
        <button 
          className="filter-btn" 
          onClick={()=>{
          const topRatedRestaurants = restaurantList.filter(
            (restaurant) => restaurant.info.avgRating > 4.3
          );
          setRestaurants(topRatedRestaurants);
        }}>Top Rated Restaurants</button>
      </div>
      <div className="restaurant-container">
        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.info.id}
            restaurant={restaurant}
          />
        ))}
      </div>
    </div>
  );
};

export default Body;