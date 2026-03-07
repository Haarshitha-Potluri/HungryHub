import React,{useEffect,useState} from "react";
import API from "../../services/api";

function ManageMenu(){

const [menu,setMenu] = useState([]);
const [restaurants,setRestaurants] = useState([]);
const [categories,setCategories] = useState([]);

const [item,setItem] = useState({
restaurantId:"",
categoryId:"",
name:"",
description:"",
price:"",
imageUrl:""
});

useEffect(()=>{
loadMenu();
loadRestaurants();
},[]);

const loadMenu = ()=>{

API.get("/restaurants")
.then(res=>{

const restaurants = res.data;

let allItems = [];

restaurants.forEach(r=>{

API.get(`/restaurants/${r.id}/menu`)
.then(menuRes=>{

allItems = [...allItems, ...menuRes.data];
setMenu([...allItems]);

});

});

});

};

const loadRestaurants = ()=>{
API.get("/restaurants")
.then(res=>setRestaurants(res.data));
};

const loadCategories = (restaurantId) => {

if(!restaurantId) return;

API.get(`/categories/restaurant/${restaurantId}`)
.then(res => {
  setCategories(res.data);
})
.catch(err=>{
  console.log("Category loading error", err);
});

};

const handleChange = (e) => {

const { name, value } = e.target;

setItem(prev => ({
  ...prev,
  [name]: value
}));

// load categories when restaurant changes
if(name === "restaurantId"){
  loadCategories(value);
}

};

const addMenuItem = ()=>{

if(!item.restaurantId || !item.categoryId){
alert("Select Restaurant and Category");
return;
}

const menuData = {
name:item.name,
description:item.description,
price:item.price,
imageUrl:item.imageUrl,
category:{
id:item.categoryId
}
};

API.post(`/admin/restaurants/${item.restaurantId}/menu`,menuData)

.then(()=>{

alert("Menu Item Added 🍔");

setItem({
restaurantId:"",
categoryId:"",
name:"",
description:"",
price:"",
imageUrl:""
});

loadMenu();

})

.catch(err=>{
console.log(err);
alert("Error adding menu item");
});

};

const deleteItem = (restaurantId,itemId)=>{

API.delete(`/admin/restaurants/${restaurantId}/menu/${itemId}`)
.then(()=>{
alert("Item Deleted");
loadMenu();
});

};

return(

<div style={styles.container}>

<h2 style={styles.heading}>Manage Menu 🍔</h2>

<div style={styles.formCard}>

<h3>Add Menu Item</h3>

{/* Restaurant Dropdown */}
<select
name="restaurantId"
value={item.restaurantId}
onChange={handleChange}
style={styles.input}
>
<option value="">Select Restaurant</option>

{restaurants.map(r=>(
<option key={r.id} value={r.id}>
{r.name}
</option>
))}

</select>

{/* Category Dropdown */}
<select
name="categoryId"
value={item.categoryId}
onChange={handleChange}
style={styles.input}
>

<option value="">Select Category</option>

{categories.map(c=>(
<option key={c.id} value={c.id}>
{c.name}
</option>
))}

</select>

<input
name="name"
placeholder="Item Name"
value={item.name}
onChange={handleChange}
style={styles.input}
/>

<input
name="description"
placeholder="Description"
value={item.description}
onChange={handleChange}
style={styles.input}
/>

<input
name="price"
placeholder="Price"
value={item.price}
onChange={handleChange}
style={styles.input}
/>

<input
name="imageUrl"
placeholder="Image URL"
value={item.imageUrl}
onChange={handleChange}
style={styles.input}
/>

{item.imageUrl && (
<img
src={item.imageUrl}
alt="preview"
style={styles.preview}
/>
)}

<button style={styles.addButton} onClick={addMenuItem}>
➕ Add Menu Item
</button>

</div>

<div style={styles.grid}>

{menu.map(m=>(
<div key={m.id} style={styles.card}>

<img src={m.imageUrl} alt={m.name} style={styles.image}/>

<h3>{m.name}</h3>

<p>{m.description}</p>

<p style={styles.price}>₹ {m.price}</p>

<button
style={styles.deleteButton}
onClick={()=>deleteItem(m.restaurant.id,m.id)}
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
maxWidth:"420px"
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
textAlign:"center"
},

image:{
width:"100%",
height:"150px",
objectFit:"cover",
borderRadius:"10px"
},

price:{
fontWeight:"bold",
color:"#ff4d4d"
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

export default ManageMenu;