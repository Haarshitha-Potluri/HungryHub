import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar(){

const navigate=useNavigate();

const role=localStorage.getItem("role");
const { cart } = useContext(CartContext);
const cartCount = cart.reduce((sum,item)=>sum + item.quantity,0);

const logout=()=>{
localStorage.removeItem("role");
navigate("/");
};

return(

<div style={styles.navbar}>

<h2 style={styles.logo}>Hungry Hut</h2>

<div>

{/* Not logged in */}
{!role && (
<>
<Link to="/login" style={styles.link}>Login 🔐</Link>
<Link to="/signup" style={styles.link}>Signup ✍️</Link>
</>
)}

{/* Customer navbar */}
{role==="customer" && (
<>
<Link to="/restaurants" style={styles.link}>Restaurants 🍽️</Link>
<Link to="/cart" style={styles.link}>
Cart 🛒 ({cartCount})
</Link>
<Link to="/orders" style={styles.link}>Orders 📦</Link>

<button style={styles.logout} onClick={logout}>
Logout 🚪
</button>
</>
)}

{/* Admin navbar */}
{role==="admin" && (
<>
<Link to="/admin" style={styles.link}>Admin Dashboard 👨‍💼</Link>

<button style={styles.logout} onClick={logout}>
Logout 🚪
</button>
</>
)}

</div>

</div>

);

}

const styles={

navbar:{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"15px",
background:"#023a18",
color:"white"
},

logo:{
cursor:"pointer"
},

link:{
margin:"10px",
color:"white",
textDecoration:"none",
fontWeight:"bold"
},

logout:{
marginLeft:"10px",
padding:"6px 12px",
border:"none",
borderRadius:"6px",
cursor:"pointer"
}

};

export default Navbar;