import React,{useEffect,useState} from "react";
import API from "../../services/api";

function ManageRestaurants(){

const [restaurants,setRestaurants]=useState([]);

const [restaurant,setRestaurant]=useState({
name:"",
address:"",
phone:"",
imageUrl:""
});

useEffect(()=>{
loadRestaurants();
},[]);

const loadRestaurants=()=>{
API.get("/restaurants")
.then(res=>setRestaurants(res.data));
};

const handleChange=(e)=>{
setRestaurant({...restaurant,[e.target.name]:e.target.value});
};

const addRestaurant=()=>{

API.post("/admin/restaurants",restaurant)
.then(()=>{
alert("Restaurant Added 🍽️");

setRestaurant({
name:"",
address:"",
phone:"",
imageUrl:""
});

loadRestaurants();
});

};

const deleteRestaurant=(id)=>{

API.delete(`/admin/restaurants/${id}`)
.then(()=>{
alert("Restaurant Deleted");
loadRestaurants();
});

};

return(

<div style={styles.container}>

<h2 style={styles.heading}>Manage Restaurants 🍽️</h2>

{/* Add Restaurant Form */}
<div style={styles.formCard}>

<h3>Add New Restaurant</h3>

<input
name="name"
placeholder="Restaurant Name"
value={restaurant.name}
onChange={handleChange}
style={styles.input}
/>

<input
name="address"
placeholder="Address"
value={restaurant.address}
onChange={handleChange}
style={styles.input}
/>

<input
name="phone"
placeholder="Phone"
value={restaurant.phone}
onChange={handleChange}
style={styles.input}
/>

<input
name="imageUrl"
placeholder="Image URL"
value={restaurant.imageUrl}
onChange={handleChange}
style={styles.input}
/>

{/* Image Preview */}
{restaurant.imageUrl && (
<img
src={restaurant.imageUrl}
alt="preview"
style={styles.preview}
/>
)}

<button style={styles.addButton} onClick={addRestaurant}>
➕ Add Restaurant
</button>

</div>

{/* Restaurant List */}
<div style={styles.grid}>

{restaurants.map(r=>(
<div key={r.id} style={styles.card}>

<img src={r.imageUrl} alt={r.name} style={styles.image}/>

<h3>{r.name}</h3>

<p>📍 {r.address}</p>

<p>📞 {r.phone}</p>

<button
style={styles.deleteButton}
onClick={()=>deleteRestaurant(r.id)}
>
Delete 🗑
</button>

</div>
))}

</div>

</div>

);

}

const styles={

container:{
padding:"40px",
background:"#f6f6f6",
minHeight:"100vh"
},

heading:{
marginBottom:"30px"
},

formCard:{
background:"white",
padding:"25px",
borderRadius:"12px",
boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
marginBottom:"40px",
maxWidth:"400px"
},

input:{
width:"100%",
padding:"10px",
margin:"8px 0",
borderRadius:"6px",
border:"1px solid #ccc"
},

preview:{
width:"100%",
height:"150px",
objectFit:"cover",
borderRadius:"8px",
marginTop:"10px"
},

addButton:{
marginTop:"10px",
padding:"10px",
width:"100%",
background:"#ff4d4d",
color:"white",
border:"none",
borderRadius:"6px",
cursor:"pointer",
fontWeight:"bold"
},

grid:{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",
gap:"20px"
},

card:{
background:"white",
padding:"15px",
borderRadius:"12px",
boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
textAlign:"center",
transition:"transform 0.2s",
cursor:"pointer"
},

image:{
width:"100%",
height:"150px",
objectFit:"cover",
borderRadius:"10px"
},

deleteButton:{
marginTop:"10px",
padding:"8px",
background:"#333",
color:"white",
border:"none",
borderRadius:"6px",
cursor:"pointer"
}

};

export default ManageRestaurants;