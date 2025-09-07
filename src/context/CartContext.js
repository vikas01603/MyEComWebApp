import React, { createContext, useContext, useEffect, useState } from "react";
import API from "../utils/api";
import { useAuth } from "./AuthContext";

const CartCtx = createContext();

export const CartProvider = ({ children }) => {
  const { token } = useAuth();
  const [cart, setCart] = useState({ items: [] });

  const refresh = async () => {
    try {
      if (!token) { setCart({ items: [] }); return; }
      const { data } = await API.get("/cart");
      setCart(data);
    } catch (err) {
      console.error("refresh cart error", err);
    }
  };

  useEffect(() => { refresh(); }, [token]);

  const add = async (itemId, quantity = 1) => {
    const { data } = await API.post("/cart/add", { itemId, quantity });
    setCart(data);
  };
  const remove = async (itemId) => {
    const { data } = await API.delete(`/cart/remove/${itemId}`);
    setCart(data);
  };
  const updateQty = async (itemId, quantity) => {
    if (quantity < 1) return remove(itemId);
    const { data } = await API.put("/cart/update", { itemId, quantity });
    setCart(data);
  };
  const clear = async () => {
    const { data } = await API.delete("/cart/clear");
    setCart(data);
  };

  const total = cart.items?.reduce((sum, i) => sum + (i.itemId?.price || 0) * i.quantity, 0) || 0;

  return <CartCtx.Provider value={{ cart, total, refresh, add, remove, updateQty, clear }}>{children}</CartCtx.Provider>;
};

export const useCart = () => useContext(CartCtx);
