import { useEffect, useState } from "react";

export function useCart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("/api/cart", { credentials: "include" })
      .then(res => res.json())
      .then(data => setCart(data));
  }, []);

  const addToCart = async (item) => {
    await fetch("/api/cart/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(item),
    });

    setCart(prev => [...prev, item]);
  };

  const removeFromCart = async (id) => {
    await fetch("/api/cart/remove", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id }),
    });

    setCart(prev => prev.filter(i => i.id !== id));
  };

  return { cart, addToCart, removeFromCart };
}
