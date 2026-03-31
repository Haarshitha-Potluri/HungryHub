// import React, { useContext, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { CartContext } from "../context/CartContext";
// import Confetti from "react-confetti";

// function OrderSuccess(){

// const location = useLocation();
// const navigate = useNavigate();
// const { clearCart } = useContext(CartContext);

// const {cart,total} = location.state || {cart:[],total:0};

// useEffect(()=>{

// const previousOrders = JSON.parse(localStorage.getItem("orders")) || [];

// const newOrder = {
// items: cart,
// total: total,
// date: new Date().toLocaleString()
// };

// localStorage.setItem("orders", JSON.stringify([...previousOrders,newOrder]));

// clearCart();

// },[]);

// return(

// <div style={styles.container}>

// <Confetti numberOfPieces={100}/>

// <div style={styles.card}>

// <h1 style={styles.successIcon}>✅</h1>

// <h2>Order Placed Successfully!</h2>

// <p style={styles.delivery}>⏱ Estimated delivery: 25–30 mins</p>

// <h3>Your Order</h3>

// {cart.map(item=>(

// <div key={item.id} style={styles.itemCard}>

// <img
// src={item.imageUrl}
// alt={item.name}
// style={styles.image}
// />

// <div style={styles.itemInfo}>

// <p style={styles.itemName}>
// {item.name} × {item.quantity}
// </p>

// <p style={styles.itemPrice}>
// ₹ {item.price * item.quantity}
// </p>

// </div>

// </div>

// ))}
// <hr/>

// <h2>Total Paid: ₹ {total}</h2>

// <button
// style={styles.button}
// onClick={()=>navigate("/restaurants")}
// >
// Order Again 🍔
// </button>

// </div>

// </div>

// );

// }

// const styles={

// container:{
// display:"flex",
// justifyContent:"center",
// alignItems:"center",
// height:"100vh",
// background:"#f6f6f6"
// },

// card:{
// background:"white",
// padding:"40px",
// borderRadius:"12px",
// boxShadow:"0 6px 20px rgba(0,0,0,0.1)",
// textAlign:"center",
// width:"400px"
// },

// successIcon:{
// fontSize:"60px",
// color:"green"
// },

// delivery:{
// color:"#555",
// marginBottom:"20px"
// },

// item:{
// display:"flex",
// justifyContent:"space-between",
// marginBottom:"8px"
// },

// button:{
// marginTop:"20px",
// padding:"10px 25px",
// background:"#ff4d4d",
// color:"white",
// border:"none",
// borderRadius:"8px",
// cursor:"pointer",
// fontWeight:"bold"
// },

// itemCard:{
// display:"flex",
// alignItems:"center",
// gap:"15px",
// marginBottom:"15px",
// padding:"10px",
// borderBottom:"1px solid #eee"
// },

// image:{
// width:"60px",
// height:"60px",
// objectFit:"cover",
// borderRadius:"8px"
// },

// itemInfo:{
// flex:1,
// display:"flex",
// justifyContent:"space-between",
// alignItems:"center"
// },

// itemName:{
// fontWeight:"500"
// },

// itemPrice:{
// color:"#ff4d4d",
// fontWeight:"bold"
// }

// };

// export default OrderSuccess;

import React, { useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import Confetti from "react-confetti";

function OrderSuccess() {

  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useContext(CartContext);

  const { cart, total, paymentMethod } = location.state || {
    cart: [],
    total: 0,
    paymentMethod: ""
  };

  useEffect(() => {

    const previousOrders = JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = {
      items: cart,
      total: total,
      paymentMethod: paymentMethod, // ✅ STORED
      date: new Date().toLocaleString()
    };

    localStorage.setItem("orders", JSON.stringify([...previousOrders, newOrder]));

    clearCart();

  }, []);

  return (
    <div style={styles.container}>

      <Confetti numberOfPieces={100} />

      <div style={styles.card}>

        <h1 style={styles.successIcon}>✅</h1>
        <h2>Order Placed Successfully!</h2>

        <p style={styles.delivery}>⏱ Estimated delivery: 25–30 mins</p>

        <h3>Your Order</h3>

        {cart.map(item => (
          <div key={item.id} style={styles.itemCard}>
            <img src={item.imageUrl} alt={item.name} style={styles.image} />

            <div style={styles.itemInfo}>
              <p>{item.name} × {item.quantity}</p>
              <p>₹ {item.price * item.quantity}</p>
            </div>
          </div>
        ))}

        <hr />

        <h2>Total Paid: ₹ {total}</h2>

        {/* ✅ PAYMENT METHOD DISPLAY */}
        <h3 style={{ marginTop: "10px" }}>
          Payment Method: {paymentMethod === "COD" ? "Cash on Delivery 💵" : "UPI 📱"}
        </h3>

        <button
          style={styles.button}
          onClick={() => navigate("/restaurants")}
        >
          Order Again 🍔
        </button>

      </div>

    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#f6f6f6"
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "400px"
  },

  successIcon: {
    fontSize: "60px",
    color: "green"
  },

  delivery: {
    color: "#555",
    marginBottom: "20px"
  },

  button: {
    marginTop: "20px",
    padding: "10px 25px",
    background: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  itemCard: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "15px",
    padding: "10px",
    borderBottom: "1px solid #eee"
  },

  image: {
    width: "60px",
    height: "60px",
    objectFit: "cover",
    borderRadius: "8px"
  },

  itemInfo: {
    flex: 1,
    display: "flex",
    justifyContent: "space-between"
  }
};

export default OrderSuccess;