import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/Signup";
import RestaurantList from "./components/RestaurantList";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import OrderSuccess from "./components/OrderSuccess";
import ProtectedRoute from "./components/ProtectedRoute";
import OrderHistory from "./components/OrderHistory";

import AdminDashboard from "./components/admin/AdminDashboard";
import ManageRestaurants from "./components/admin/ManageRestaurants";
import ManageMenu from "./components/admin/ManageMenu";
import ManageOrders from "./components/admin/ManageOrders";
import Home from "./components/Home";


import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>

      <BrowserRouter>

        <Navbar/>
<Routes>

<Route path="/" element={<Home/>}/>  
<Route path="/login" element={<Login/>}/>
<Route path="/signup" element={<Signup/>}/>

<Route
path="/restaurants"
element={
<ProtectedRoute>
<RestaurantList/>
</ProtectedRoute>
}
/>

<Route
path="/menu/:id"
element={
<ProtectedRoute>
<Menu/>
</ProtectedRoute>
}
/>

<Route
path="/cart"
element={
<ProtectedRoute>
<Cart/>
</ProtectedRoute>
}
/>

<Route
path="/order-success"
element={
<ProtectedRoute>
<OrderSuccess/>
</ProtectedRoute>
}
/>

<Route
path="/orders"
element={
<ProtectedRoute>
<OrderHistory/>
</ProtectedRoute>
}
/>

<Route path="/admin" element={<AdminDashboard/>}/>
<Route path="/admin/restaurants" element={<ManageRestaurants/>}/>
<Route path="/admin/menu" element={<ManageMenu/>}/>
<Route path="/admin/orders" element={<ManageOrders/>}/>

</Routes>

      </BrowserRouter>

    </CartProvider>
  );
}

export default App;