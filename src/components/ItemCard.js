import React from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function ItemCard({ item }) {
  const { token } = useAuth();
  const { add } = useCart();

  return (
    <div className="card">
      {/* ✅ Fix: styled image */}
      <img
        src={item.image}
        alt={item.name}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderTopLeftRadius: "12px",
          borderTopRightRadius: "12px",
          backgroundColor: "#f8f8f8"
        }}
      />
      <div className="card-body">
        <div className="row space">
          <div>
            <div style={{ fontWeight: 700 }}>{item.name}</div>
            <div className="small badge">{item.category}</div>
          </div>
          <div className="price">₹{item.price}</div>
        </div>
        <div style={{ marginTop: 12 }}>
          <button
            className="btn primary"
            onClick={() =>
              token ? add(item._id, 1) : alert("Login to add to cart")
            }
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
