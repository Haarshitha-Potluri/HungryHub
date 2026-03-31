// import React,{useState} from "react";
// import API from "../services/api";
// import { useNavigate, Link } from "react-router-dom";

// function Login(){

// const navigate = useNavigate();

// const [login,setLogin] = useState({
// email:"",
// password:""
// });

// const handleChange = (e) => {
// setLogin({...login,[e.target.name]:e.target.value});
// };

// const handleLogin = async(roleType) => {

// try{

// const payload = {
// email: login.email,
// password: login.password
// };

// const res = await API.post("/login",payload);

// if(res.data.role === roleType){

// // store role in localStorage
// localStorage.removeItem("role");
// localStorage.setItem("role",roleType);

// if(roleType === "admin"){
// navigate("/admin");
// }else{
// navigate("/restaurants");
// }

// }else{

// alert("Invalid credentials for " + roleType);

// }

// }catch(error){

// alert("Login error");

// }

// };

// return(

// <div style={styles.container}>

// <div style={styles.card}>

// <h2>Login 🔐</h2>

// <input
// name="email"
// placeholder="Email"
// style={styles.input}
// onChange={handleChange}
// />

// <input
// name="password"
// type="password"
// placeholder="Password"
// style={styles.input}
// onChange={handleChange}
// />

// <button
// style={styles.customerBtn}
// onClick={()=>handleLogin("customer")}
// >
// Customer Login 🍔
// </button>

// <button
// style={styles.adminBtn}
// onClick={()=>handleLogin("admin")}
// >
// Admin Login 👨‍💼
// </button>

// <p style={styles.text}>
// Don't have an account?{" "}
// <Link to="/signup" style={styles.link}>
// Signup
// </Link>
// </p>

// </div>

// </div>

// );

// }

// const styles = {

// container:{
// display:"flex",
// justifyContent:"center",
// alignItems:"center",
// height:"80vh",
// background:"#f5f5f5"
// },

// card:{
// background:"white",
// padding:"40px",
// borderRadius:"10px",
// boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
// textAlign:"center",
// width:"320px"
// },

// input:{
// width:"100%",
// padding:"10px",
// margin:"10px 0",
// borderRadius:"6px",
// border:"1px solid #ccc"
// },

// customerBtn:{
// width:"100%",
// padding:"10px",
// marginTop:"10px",
// background:"#ff4d4d",
// color:"white",
// border:"none",
// borderRadius:"6px",
// cursor:"pointer",
// fontWeight:"bold"
// },

// adminBtn:{
// width:"100%",
// padding:"10px",
// marginTop:"10px",
// background:"#333",
// color:"white",
// border:"none",
// borderRadius:"6px",
// cursor:"pointer",
// fontWeight:"bold"
// },

// text:{
// marginTop:"15px",
// fontSize:"14px"
// },

// link:{
// color:"#ff4d4d",
// textDecoration:"none",
// fontWeight:"bold"
// }

// };

// export default Login;

import React,{useState} from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo.jpeg"; // ✅ ADD THIS

function Login(){

const navigate = useNavigate();

const [login,setLogin] = useState({
email:"",
password:""
});

const handleChange = (e) => {
setLogin({...login,[e.target.name]:e.target.value});
};

const handleLogin = async(roleType) => {

try{

const payload = {
email: login.email,
password: login.password
};

const res = await API.post("/login",payload);

if(res.data.role === roleType){

localStorage.removeItem("role");
localStorage.setItem("role",roleType);

if(roleType === "admin"){
navigate("/admin");
}else{
navigate("/restaurants");
}

}else{

alert("Invalid credentials for " + roleType);

}

}catch(error){

alert("Login error");

}

};

return(

<div style={styles.container}>

<div style={styles.card}>

<h2 style={styles.title}>Login 🔐</h2>

<input
name="email"
placeholder="Email"
style={styles.input}
onChange={handleChange}
/>

<input
name="password"
type="password"
placeholder="Password"
style={styles.input}
onChange={handleChange}
/>

<button
style={styles.customerBtn}
onClick={()=>handleLogin("customer")}
>
Customer Login 🍔
</button>

<button
style={styles.adminBtn}
onClick={()=>handleLogin("admin")}
>
Admin Login 👨‍💼
</button>

<p style={styles.text}>
Don't have an account?{" "}
<Link to="/signup" style={styles.link}>
Signup
</Link>
</p>

</div>

</div>

);

}

const styles = {

container:{
height:"100vh",

// ✅ SAME BG AS SIGNUP
backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${logo})`,
backgroundSize:"cover",
backgroundPosition:"center",

display:"flex",
justifyContent:"center",
alignItems:"center"
},

card:{
background:"rgba(255,255,255,0.15)", // ✅ GLASS EFFECT
backdropFilter:"blur(12px)",
padding:"40px",
borderRadius:"15px",
boxShadow:"0 8px 25px rgba(0,0,0,0.3)",
textAlign:"center",
width:"320px"
},

title:{
color:"white",
marginBottom:"20px"
},

input:{
width:"100%",
padding:"10px",
margin:"10px 0",
borderRadius:"8px",
border:"none"
},

customerBtn:{
width:"100%",
padding:"10px",
marginTop:"10px",
background:"#ff4d4d",
color:"white",
border:"none",
borderRadius:"8px",
cursor:"pointer",
fontWeight:"bold"
},

adminBtn:{
width:"100%",
padding:"10px",
marginTop:"10px",
background:"#333",
color:"white",
border:"none",
borderRadius:"8px",
cursor:"pointer",
fontWeight:"bold"
},

text:{
marginTop:"15px",
fontSize:"14px",
color:"white" // ✅ IMPORTANT FOR DARK BG
},

link:{
color:"#ff4d4d",
textDecoration:"none",
fontWeight:"bold"
}

};

export default Login;