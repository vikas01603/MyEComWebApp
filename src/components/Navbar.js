import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <div className="nav-inner container">
        <Link to="/" className="brand">VVikas<span>Shop</span></Link>
        <div className="nav-links">
          <Link className="btn" to="/">Browse</Link>
          <Link className="btn" to="/cart">Cart ({cart.items?.length || 0})</Link>
          {!user ? (
            <>
              <Link className="btn" to="/login">Login</Link>
              <Link className="btn primary" to="/signup">Sign Up</Link>
            </>
          ) : (
            <>
              <span className="small">Hi, {user.name}</span>
              <button className="btn" onClick={() => { logout(); navigate("/"); }}>Logout</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
