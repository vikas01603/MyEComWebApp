import React from "react";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { cart, total, clear } = useCart();

  return (
    <div className="container">
      <h2 style={{margin:"12px 0"}}>Your Cart</h2>
      {cart.items?.length === 0 ? (
        <div className="small">Your cart is empty.</div>
      ) : (
        <>
          {cart.items.map((it) => <CartItem key={it.itemId._id} it={it} />)}
          <div className="cart-total">
            <div className="price">Total: ₹{total}</div>
            <button className="btn" onClick={clear}>Clear</button>
            <button className="btn primary" onClick={()=>alert("Demo checkout complete ✨")}>Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}
