import React,{useEffect,useState} from "react";
import API from "../services/api";
import {useNavigate} from "react-router-dom";
import "./RestaurantList.css";

function RestaurantList(){

const [restaurants,setRestaurants]=useState([]);
const navigate=useNavigate();

useEffect(()=>{

API.get("/restaurants")
.then(res=>{
setRestaurants(res.data);
});

},[]);

return(

<div className="restaurant-container">

<h2>Explore Restaurants 🍽️</h2>

<div className="restaurant-grid">

{restaurants.map((r)=>(

<div
key={r.id}
className="restaurant-card"
onClick={()=>navigate(`/menu/${r.id}`)}
>

<img
src={r.imageUrl}
alt={r.name}
className="restaurant-image"
/>

<div className="restaurant-info">

<h3>{r.name}</h3>

<p className="location">📍 {r.address}</p>

<div className="restaurant-details">

<span className="rating">⭐ {r.rating || "4.2"}</span>

<span className="time">⏱ {r.deliveryTime || "25-30 mins"}</span>

<span className="fee">🚚 ₹30</span>

</div>

</div>

</div>

))}

</div>

</div>

);

}

export default RestaurantList;