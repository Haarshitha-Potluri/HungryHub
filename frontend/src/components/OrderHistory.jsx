import React,{useEffect,useState} from "react";

function OrderHistory(){

const [orders,setOrders] = useState([]);

useEffect(()=>{

const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];

setOrders(savedOrders);

},[]);

return(

<div style={styles.container}>

<h2>Your Orders 📦</h2>

{orders.length === 0 && <p>No orders yet</p>}

{orders.map((order,index)=>(

<div key={index} style={styles.card}>

<h3>Order #{index+1}</h3>

<p style={styles.date}>{order.date}</p>

{order.items.map(item=>(

<div key={item.id} style={styles.item}>

<span>{item.name} × {item.quantity}</span>

<span>₹ {item.price * item.quantity}</span>

</div>

))}

<h3>Total: ₹ {order.total}</h3>

</div>

))}

</div>

);

}

const styles={

container:{
padding:"40px"
},

card:{
background:"white",
padding:"20px",
marginBottom:"20px",
borderRadius:"10px",
boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
},

item:{
display:"flex",
justifyContent:"space-between"
},

date:{
color:"#777",
fontSize:"14px"
}

};

export default OrderHistory;