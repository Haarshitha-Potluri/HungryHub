import React from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard(){

const navigate = useNavigate();

return(

<div style={styles.container}>

<h2>Admin Dashboard 👨‍💼</h2>

<div style={styles.grid}>

<div style={styles.card} onClick={()=>navigate("/admin/restaurants")}>
<h3>Manage Restaurants 🍽️</h3>
<p>Add / Edit / Delete Restaurants</p>
</div>

<div style={styles.card} onClick={()=>navigate("/admin/menu")}>
<h3>Manage Menu 🍔</h3>
<p>Add / Edit / Delete Menu Items</p>
</div>

<div style={styles.card} onClick={()=>navigate("/admin/orders")}>
<h3>Manage Orders 📦</h3>
<p>View and Update Order Status</p>
</div>

</div>

</div>

);

}

const styles={
container:{padding:"40px"},
grid:{
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
gap:"20px"
},
card:{
background:"white",
padding:"25px",
borderRadius:"10px",
boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
cursor:"pointer"
}
};

export default AdminDashboard;