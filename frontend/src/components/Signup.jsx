import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Signup() {

const navigate = useNavigate();

const [user,setUser]=useState({
username:"",
email:"",
password:"",
mobileNumber:""
});

const handleChange=(e)=>{
setUser({...user,[e.target.name]:e.target.value});
};

const handleSubmit=async(roleType)=>{

try{

const payload = {
...user,
role: roleType
};

await API.post("/signup",payload);

alert(roleType + " account created successfully");

// redirect to login page
navigate("/");

}catch(error){

alert("Error creating account");

}

};

return(

<div style={styles.container}>

<div style={styles.card}>

<h2>Signup ✍️</h2>

<input
name="username"
placeholder="Username"
style={styles.input}
onChange={handleChange}
/>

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

<input
name="mobileNumber"
placeholder="Mobile Number"
style={styles.input}
onChange={handleChange}
/>

<button
style={styles.customerBtn}
onClick={()=>handleSubmit("customer")}
>
Signup as Customer 🍔
</button>

<button
style={styles.adminBtn}
onClick={()=>handleSubmit("admin")}
>
Signup as Admin 👨‍💼
</button>

<p style={styles.text}>
Already a member?{" "}
<Link to="/" style={styles.link}>
Login
</Link>
</p>

</div>

</div>

);

}

const styles={

container:{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"80vh",
background:"#f5f5f5"
},

card:{
background:"white",
padding:"40px",
borderRadius:"10px",
boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
textAlign:"center",
width:"320px"
},

input:{
width:"100%",
padding:"10px",
margin:"10px 0",
borderRadius:"6px",
border:"1px solid #ccc"
},

customerBtn:{
width:"100%",
padding:"10px",
marginTop:"10px",
background:"#ff4d4d",
color:"white",
border:"none",
borderRadius:"6px",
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
borderRadius:"6px",
cursor:"pointer",
fontWeight:"bold"
},

text:{
marginTop:"15px",
fontSize:"14px"
},

link:{
color:"#ff4d4d",
textDecoration:"none",
fontWeight:"bold"
}

};

export default Signup;