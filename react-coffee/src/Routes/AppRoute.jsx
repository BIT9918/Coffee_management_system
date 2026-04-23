import React from "react";
import { Route, Routes } from "react-router-dom";
import CoffeeList from "../pages/Admin/CoffeeList";
import AddCoffee from "../pages/Admin/AddCoffee";
import AdminHistory from "../pages/Admin/AdminHistory";
import UserProduct from "../pages/User/UserProduct";
import UserLayout from "../pages/User/UserLayout";
import Contact from "../pages/User/Contact";
import Cart from "../pages/User/Cart";
import Home from "../pages/User/Home";
import PaymentSuccess from "../pages/User/PaymentSuccess";  
import Login from "../pages/Login";
import Register from "../pages/Register";
import ProtectedRoute from "../pages/ProtectedRoute";

function AppRoute() {
  return (
    <div>
      <Routes>
        {/* User Pages — UserLayout wraps all /user/* routes (navbar + Outlet) */}
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<UserProduct />} />
          <Route path="contact" element={<Contact />} />
          <Route path="cart" element={<Cart />} />
          <Route path="login" element={<Login />} />
          <Route path="payment-success" element={<PaymentSuccess />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Admin Pages */}
        <Route path="/admin" element={<ProtectedRoute role="admin"><CoffeeList /></ProtectedRoute>} />
        <Route path="/admin/history" element={<ProtectedRoute role="admin"><AdminHistory /></ProtectedRoute>} />

        {/* Default: redirect to user */}
        <Route path="/" element={<UserLayout />}>
          <Route index element={<UserProduct />} />
        </Route>
      </Routes>
    </div>
  );
}

export default AppRoute;