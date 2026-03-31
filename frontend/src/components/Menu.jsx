// import React, { useEffect, useState, useContext } from "react";
// import { useParams } from "react-router-dom";
// import API from "../services/api";
// import { CartContext } from "../context/CartContext";
// import { toast } from "react-toastify";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// function Menu() {

// const { id } = useParams();
// const [menu,setMenu] = useState([]);
// const [hovered,setHovered] = useState(null);

// const { addToCart } = useContext(CartContext);

// useEffect(()=>{

// API.get(`/restaurants/${id}/menu-by-category`)
// .then(res=>{
// setMenu(res.data);
// });

// },[id]);

// // section order
// const sectionOrder = [
// "Starters",
// "Main Course",
// "Pizzas",
// "Sides",
// "Desserts",
// "Drinks"
// ];

// // sorting menu sections
// const sortedMenu = [...menu].sort(
// (a,b) => sectionOrder.indexOf(a.categoryName) - sectionOrder.indexOf(b.categoryName)
// );

// return(

// <div style={styles.container}>

// <h2 style={styles.heading}>Menu 🍽️</h2>

// {sortedMenu.map((section)=>(

// <div key={section.categoryName} style={styles.section}>

// <h3 style={styles.sectionTitle}>{section.categoryName}</h3>

// <div style={styles.grid}>

// {section.items.map((item)=>(

// <div
// key={item.id}
// style={{
// ...styles.card,
// transform: hovered===item.id ? "translateY(-6px)" : "translateY(0)",
// boxShadow: hovered===item.id
// ? "0 8px 18px rgba(0,0,0,0.15)"
// : "0 4px 12px rgba(0,0,0,0.1)"
// }}
// onMouseEnter={()=>setHovered(item.id)}
// onMouseLeave={()=>setHovered(null)}
// >

// <img
// src={item.imageUrl}
// alt={item.name}
// style={{
// ...styles.image,
// transform: hovered===item.id ? "scale(1.05)" : "scale(1)"
// }}
// />

// <div>

// <h4 style={styles.title}>{item.name}</h4>

// <p style={styles.description}>{item.description}</p>

// <p style={styles.price}>₹ {item.price}</p>

// <button
// style={styles.button}
// onClick={()=>{
// addToCart(item);
// toast.success(`${item.name} added to cart 🛒`);
// }}
// >
// Add to Cart
// </button>

// </div>

// </div>

// ))}


// </div>

// </div>

// ))}
// <ToastContainer position="top-right" autoClose={750}/>
// </div>

// );

// }

// const styles = {

// container:{
// padding:"30px",
// background:"#f6f6f6",
// minHeight:"100vh"
// },

// heading:{
// marginBottom:"25px"
// },

// section:{
// marginBottom:"40px"
// },

// sectionTitle:{
// borderBottom:"3px solid #ff4d4d",
// paddingBottom:"8px",
// marginBottom:"20px",
// fontSize:"22px"
// },

// grid:{
// display:"grid",
// gridTemplateColumns:"repeat(auto-fill, minmax(320px,1fr))",
// gap:"25px"
// },

// card:{
// background:"white",
// borderRadius:"12px",
// padding:"15px",
// boxShadow:"0 4px 12px rgba(0,0,0,0.1)",
// display:"flex",
// flexDirection:"column",
// justifyContent:"space-between",
// transition:"all 0.2s ease",
// cursor:"pointer"
// },

// image:{
// width:"100%",
// height:"170px",
// objectFit:"cover",
// borderRadius:"10px",
// marginBottom:"10px",
// transition:"transform 0.3s ease"
// },

// title:{
// fontSize:"18px",
// fontWeight:"600",
// margin:"5px 0"
// },

// description:{
// fontSize:"14px",
// color:"#666",
// minHeight:"40px"
// },

// price:{
// fontSize:"16px",
// fontWeight:"bold",
// color:"#ff4d4d",
// marginTop:"5px"
// },

// button:{
// marginTop:"10px",
// padding:"8px",
// background:"#ff4d4d",
// color:"white",
// border:"none",
// borderRadius:"6px",
// cursor:"pointer",
// fontWeight:"500",
// transition:"transform 0.15s ease"
// }

// };

// export default Menu;

import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { CartContext } from "../context/CartContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SmartBiteAssistant from "./SmartBiteAssistant";

function Menu() {

  const { id } = useParams();
  const [menu, setMenu] = useState([]);
  const [hovered, setHovered] = useState(null);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    // ✅ FIXED API CALL
    API.get(`/restaurants/${id}/menu-by-category`)
      .then(res => {
        setMenu(res.data);
      })
      .catch(err => console.error(err));
  }, [id]);

  const sectionOrder = [
    "Starters",
    "Main Course",
    "Pizzas",
    "Sides",
    "Desserts",
    "Drinks"
  ];

  const sortedMenu = [...menu].sort(
    (a, b) =>
      sectionOrder.indexOf(a.categoryName) -
      sectionOrder.indexOf(b.categoryName)
  );

  return (
    <div style={styles.container}>

      <h2 style={styles.heading}>Menu 🍽️</h2>

      {sortedMenu.map((section) => (
        <div key={section.categoryName} style={styles.section}>

          <h3 style={styles.sectionTitle}>{section.categoryName}</h3>

          <div style={styles.grid}>

            {section.items.map((item) => (
              <div
                key={item.id}
                style={{
                  ...styles.card,
                  transform:
                    hovered === item.id
                      ? "translateY(-6px)"
                      : "translateY(0)",
                  boxShadow:
                    hovered === item.id
                      ? "0 8px 18px rgba(0,0,0,0.15)"
                      : "0 4px 12px rgba(0,0,0,0.1)"
                }}
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}
              >

                <img
                  src={item.imageUrl}
                  alt={item.name}
                  style={{
                    ...styles.image,
                    transform:
                      hovered === item.id
                        ? "scale(1.05)"
                        : "scale(1)"
                  }}
                />

                <div>
                  <h4 style={styles.title}>{item.name}</h4>

                  <p style={styles.description}>
                    {item.description}
                  </p>

                  <p style={styles.price}>₹ {item.price}</p>

                  <button
                    style={styles.button}
                    onClick={() => {
                      addToCart(item);

                      // ✅ FIXED TOAST
                      toast.success(`${item.name} added to cart 🛒`);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>

              </div>
            ))}

          </div>
        </div>
      ))}

      {/* SMART ASSISTANT */}
      <div style={styles.aiSection}>
        <SmartBiteAssistant />
      </div>

      <ToastContainer position="top-right" autoClose={750} />

    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    background: "#f6f6f6",
    minHeight: "100vh"
  },

  heading: {
    marginBottom: "25px"
  },

  section: {
    marginBottom: "40px"
  },

  sectionTitle: {
    borderBottom: "3px solid #ff4d4d",
    paddingBottom: "8px",
    marginBottom: "20px",
    fontSize: "22px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px,1fr))",
    gap: "25px"
  },

  card: {
    background: "white",
    borderRadius: "12px",
    padding: "15px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    transition: "all 0.2s ease",
    cursor: "pointer"
  },

  image: {
    width: "100%",
    height: "170px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "10px",
    transition: "transform 0.3s ease"
  },

  title: {
    fontSize: "18px",
    fontWeight: "600",
    margin: "5px 0"
  },

  description: {
    fontSize: "14px",
    color: "#666",
    minHeight: "40px"
  },

  price: {
    fontSize: "16px",
    fontWeight: "bold",
    color: "#ff4d4d",
    marginTop: "5px"
  },

  button: {
    marginTop: "10px",
    padding: "8px",
    background: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500"
  },

  aiSection: {
    marginTop: "50px",
    display: "flex",
    justifyContent: "center"
  }
};

export default Menu;