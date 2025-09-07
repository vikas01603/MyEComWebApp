import React from "react";
import { useCart } from "../context/CartContext";

export default function CartItem({ it }) {
  const { updateQty, remove } = useCart();
  const p = it.itemId;

  return (
    <div className="cart-row">
      <img src={p.image} alt={p.name} style={{ width: 80, height: 60, objectFit: "cover", borderRadius: 8 }} />
      <div>
        <div style={{ fontWeight: 700 }}>{p.name}</div>
        <div className="small badge">{p.category}</div>
      </div>
      <div>₹{p.price}</div>
      <div className="qty">
        <button className="btn" onClick={() => updateQty(p._id, it.quantity - 1)}>-</button>
        <div>{it.quantity}</div>
        <button className="btn" onClick={() => updateQty(p._1 ? p._1 : p._id, it.quantity + 1)}>+</button>
      </div>
      <button className="btn" onClick={() => remove(p._id)}>Remove</button>
    </div>
  );
}
