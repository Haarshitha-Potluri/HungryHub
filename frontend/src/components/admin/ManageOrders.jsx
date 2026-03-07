import React,{useEffect,useState} from "react";
import API from "../../services/api";

function ManageOrders(){

const [orders,setOrders] = useState([]);

useEffect(()=>{
loadOrders();
},[]);

const loadOrders = ()=>{
API.get("/admin/orders")
.then(res=>{
setOrders(res.data);
});
};

const updateStatus = (id,status)=>{

API.post(`/admin/orders/${id}/status`,{status})
.then(()=>{
alert("Order status updated");
loadOrders();
});

};

return(

<div style={styles.container}>

<h2 style={styles.heading}>Manage Orders 📦</h2>

<table style={styles.table}>

<thead style={styles.thead}>
<tr>
<th style={styles.th}>Order ID</th>
<th style={styles.th}>Total Price</th>
<th style={styles.th}>Status</th>
<th style={styles.th}>Update</th>
</tr>
</thead>

<tbody>

{orders.map(order => (

<tr key={order.id} style={styles.tr}>

<td style={styles.td}>{order.id}</td>

<td style={styles.td}>₹ {order.totalPrice}</td>

<td style={styles.td}>{order.status}</td>

<td style={styles.td}>

<select
style={styles.dropdown}
value={order.status}
onChange={(e)=>updateStatus(order.id,e.target.value)}
>

<option value="PLACED">PLACED 🟡</option>
<option value="PREPARING">PREPARING 🟠</option>
<option value="OUT_FOR_DELIVERY">OUT FOR DELIVERY 🔵</option>
<option value="DELIVERED">DELIVERED 🟢</option>

</select>

</td>

</tr>

))}

</tbody>

</table>

</div>

);

}

const styles = {

container:{
padding:"40px"
},

heading:{
marginBottom:"30px"
},

table:{
width:"100%",
borderCollapse:"collapse",
background:"white",
boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
},

dropdown:{
padding:"6px",
borderRadius:"5px"
},
thead:{
background:"#ff4d4d",
color:"white"
},

th:{
padding:"12px",
textAlign:"left"
},

td:{
padding:"12px",
borderBottom:"1px solid #ddd"
},

tr:{
textAlign:"left"
}

};

export default ManageOrders;