// import React,{useContext} from "react";
// import { CartContext } from "../context/CartContext";
// import { useNavigate } from "react-router-dom";
// import API from "../services/api";

// function Cart(){

// const {cart,increaseQty,decreaseQty,clearCart} = useContext(CartContext);
// const navigate = useNavigate();

// const total = cart.reduce((sum,item)=>sum + item.price*item.quantity,0);

// const placeOrder = async () => {

// if(cart.length === 0){
// alert("Cart is empty");
// return;
// }

// try{

// const orderData = {
// items: cart,
// totalPrice: total,
// status: "PLACED"
// };

// await API.post("/orders",orderData);

// clearCart();

// navigate("/order-success",{state:{cart,total}});

// }catch(error){

// console.error(error);
// alert("Order failed");

// }

// };

// return(

// <div style={styles.container}>

// <h2 style={styles.heading}>Your Cart 🛒</h2>

// {cart.length === 0 && (

// <div style={styles.emptyCart}>

// <h3>🛒 Your Cart is Empty</h3>
// <p>Add some delicious food!</p>

// <button
// style={styles.orderMore}
// onClick={()=>navigate("/restaurants")}
// >
// Browse Restaurants 🍔
// </button>

// </div>

// )}

// {cart.map(item=>(

// <div key={item.id} style={styles.card}>

// <img src={item.imageUrl} alt={item.name} style={styles.image}/>

// <div style={styles.info}>

// <h3>{item.name}</h3>

// <p style={styles.price}>₹ {item.price}</p>

// <div style={styles.qtyBox}>

// <button
// style={styles.qtyBtn}
// onClick={()=>decreaseQty(item.id)}
// >
// -
// </button>

// <span style={styles.qty}>{item.quantity}</span>

// <button
// style={styles.qtyBtn}
// onClick={()=>increaseQty(item.id)}
// >
// +
// </button>

// </div>

// </div>

// </div>

// ))}

// {cart.length > 0 && (

// <>

// <h2 style={styles.total}>Total: ₹ {total}</h2>

// <div style={styles.buttons}>

// <button
// style={styles.clearCart}
// onClick={clearCart}
// >
// Clear Cart 🗑️
// </button>

// <button
// style={styles.orderMore}
// onClick={()=>navigate("/restaurants")}
// >
// Order More 🍔
// </button>

// <button
// style={styles.placeOrder}
// onClick={placeOrder}
// >
// Place Order ✅
// </button>

// </div>

// </>

// )}

// </div>

// );

// }

// const styles={

// container:{
// padding:"40px",
// background:"#f6f6f6",
// minHeight:"100vh"
// },

// heading:{
// marginBottom:"30px"
// },

// emptyCart:{
// textAlign:"center",
// padding:"60px"
// },

// card:{
// display:"flex",
// gap:"20px",
// marginBottom:"20px",
// padding:"20px",
// borderRadius:"12px",
// background:"white",
// boxShadow:"0 4px 12px rgba(0,0,0,0.1)"
// },

// image:{
// width:"120px",
// height:"90px",
// objectFit:"cover",
// borderRadius:"10px"
// },

// info:{
// flex:1
// },

// price:{
// color:"#ff4d4d",
// fontWeight:"bold"
// },

// qtyBox:{
// display:"flex",
// alignItems:"center",
// gap:"10px",
// marginTop:"10px"
// },

// qtyBtn:{
// width:"30px",
// height:"30px",
// border:"none",
// borderRadius:"50%",
// background:"#ff4d4d",
// color:"white",
// cursor:"pointer",
// fontSize:"18px"
// },

// qty:{
// fontWeight:"bold"
// },

// total:{
// marginTop:"20px"
// },

// buttons:{
// display:"flex",
// gap:"15px",
// marginTop:"20px"
// },

// orderMore:{
// padding:"10px 20px",
// background:"#555",
// color:"white",
// border:"none",
// borderRadius:"8px",
// cursor:"pointer"
// },

// placeOrder:{
// padding:"10px 20px",
// background:"#ff4d4d",
// color:"white",
// border:"none",
// borderRadius:"8px",
// cursor:"pointer"
// },

// clearCart:{
// padding:"10px 20px",
// background:"#222",
// color:"white",
// border:"none",
// borderRadius:"8px",
// cursor:"pointer"
// }

// };

// export default Cart;

import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Cart() {

  const { cart, increaseQty, decreaseQty, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState(""); // ✅ NEW

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const placeOrder = async () => {

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    try {

      const orderData = {
        items: cart,
        totalPrice: total,
        status: "PLACED"
      };

      await API.post("/orders", orderData);

      clearCart();

      // ✅ PASS PAYMENT METHOD
      navigate("/order-success", {
        state: { cart, total, paymentMethod }
      });

    } catch (error) {
      console.error(error);
      alert("Order failed");
    }
  };

  return (
    <div style={styles.container}>

      <h2 style={styles.heading}>Your Cart 🛒</h2>

      {cart.length === 0 && (
        <div style={styles.emptyCart}>
          <h3>🛒 Your Cart is Empty</h3>
          <p>Add some delicious food!</p>

          <button
            style={styles.orderMore}
            onClick={() => navigate("/restaurants")}
          >
            Browse Restaurants 🍔
          </button>
        </div>
      )}

      {cart.map(item => (
        <div key={item.id} style={styles.card}>

          <img src={item.imageUrl} alt={item.name} style={styles.image} />

          <div style={styles.info}>
            <h3>{item.name}</h3>
            <p style={styles.price}>₹ {item.price}</p>

            <div style={styles.qtyBox}>
              <button style={styles.qtyBtn} onClick={() => decreaseQty(item.id)}>-</button>
              <span style={styles.qty}>{item.quantity}</span>
              <button style={styles.qtyBtn} onClick={() => increaseQty(item.id)}>+</button>
            </div>
          </div>

        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h2 style={styles.total}>Total: ₹ {total}</h2>

          {/* 🔥 PAYMENT SECTION */}
          <h3>Select Payment Method 💳</h3>

          <div style={styles.paymentBox}>
            <button
              style={{
                ...styles.paymentBtn,
                background: paymentMethod === "COD" ? "#ff4d4d" : "#ddd",
                color: paymentMethod === "COD" ? "white" : "black"
              }}
              onClick={() => setPaymentMethod("COD")}
            >
              Cash on Delivery 💵
            </button>

            <button
              style={{
                ...styles.paymentBtn,
                background: paymentMethod === "UPI" ? "#ff4d4d" : "#ddd",
                color: paymentMethod === "UPI" ? "white" : "black"
              }}
              onClick={() => setPaymentMethod("UPI")}
            >
              UPI 📱
            </button>
          </div>

          <div style={styles.buttons}>

            <button style={styles.clearCart} onClick={clearCart}>
              Clear Cart 🗑️
            </button>

            <button style={styles.orderMore} onClick={() => navigate("/restaurants")}>
              Order More 🍔
            </button>

            <button style={styles.placeOrder} onClick={placeOrder}>
              Place Order ✅
            </button>

          </div>
        </>
      )}

    </div>
  );
}

const styles = {
  container: { padding: "40px", background: "#f6f6f6", minHeight: "100vh" },
  heading: { marginBottom: "30px" },
  emptyCart: { textAlign: "center", padding: "60px" },

  card: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
    padding: "20px",
    borderRadius: "12px",
    background: "white",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },

  image: { width: "120px", height: "90px", objectFit: "cover", borderRadius: "10px" },
  info: { flex: 1 },
  price: { color: "#ff4d4d", fontWeight: "bold" },

  qtyBox: { display: "flex", alignItems: "center", gap: "10px", marginTop: "10px" },
  qtyBtn: {
    width: "30px", height: "30px", border: "none", borderRadius: "50%",
    background: "#ff4d4d", color: "white", cursor: "pointer", fontSize: "18px"
  },
  qty: { fontWeight: "bold" },

  total: { marginTop: "20px" },

  paymentBox: {
    display: "flex",
    gap: "15px",
    margin: "15px 0"
  },

  paymentBtn: {
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  buttons: { display: "flex", gap: "15px", marginTop: "20px" },

  orderMore: {
    padding: "10px 20px",
    background: "#555",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  placeOrder: {
    padding: "10px 20px",
    background: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  clearCart: {
    padding: "10px 20px",
    background: "#222",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default Cart;