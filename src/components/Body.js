import RestaurantCard from "./RestaurantCard";
// import restaurantList from "../utils/mockData";
import { useEffect, useState }  from "react";
import Shimmer from "./Shimmer";

const Body = () => {

  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurant, setFilteredRestaurant] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  },[]);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=23.0301227&lng=72.5178289&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );

    /* For CORS Policy */
    // const data = await fetch(
    //   "https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=23.0301227&lng=72.5178289&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    // );

    const json = await data.json();

    // optionalm chaining ?.
    setRestaurants(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    setFilteredRestaurant(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);

  }

  //Conditional Rendering
  // if(restaurants.length === 0){
  //   return <Shimmer/>
  // }

  return restaurants.length === 0 ? <Shimmer/> : (
    <div className="body">
      <div className="filter-btn-container">
        <div className="search">
          <input type="text" className="search-box" value={searchText} onChange={(e)=>{
              setSearchText(e.target.value);
          }}/>
          <button onClick={()=>{
            //Filter the restaurant cards and update it
            // Search text
            const searchRestaurants = restaurants.filter(
              (restaurant) => restaurant?.info?.name?.toLowerCase().includes(searchText.toLowerCase())
            );
            setFilteredRestaurant(searchRestaurants);
          }}>Search</button>
        </div>
        <button 
          className="filter-btn" 
          onClick={()=>{
          const topRatedRestaurants = restaurants.filter(
            (restaurant) => restaurant?.info?.avgRating > 4.3
          );
          setFilteredRestaurant(topRatedRestaurants);
        }}>⭐ Top Rated Restaurants</button>
      </div>
      <div className="restaurant-container">
        {filteredRestaurant.map((restaurant) => (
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