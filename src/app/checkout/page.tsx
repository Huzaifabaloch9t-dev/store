"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
}

export default function Checkout() {
  const router = useRouter();
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) {
      try {
        const parsedCart = JSON.parse(stored);
        if (Array.isArray(parsedCart)) {
          // eslint-disable-next-line react-hooks/exhaustive-deps
          setCart(parsedCart);
        } else {
          console.error("Stored cart is not an array, resetting to empty.");
          setCart([]);
        }
      } catch (error) {
        console.error("Error parsing stored cart:", error);
        setCart([]);
      }
    }
  }, []);

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const placeOrder = () => {
    localStorage.removeItem("cart");
    alert("✅ Order Placed Successfully");
    router.push("/");
  };

  return (
    <motion.div
      initial={{ scale: 0.9 }}
      animate={{ scale: 1 }}
      className="min-h-screen bg-slate-900 text-white p-10"
    >
      <h1 className="text-3xl font-bold mb-6">🧾 Order Summary</h1>

      {cart.map((i) => (
        <p key={i.id} className="mb-2">
          {i.name} × {i.qty} = Rs {i.price * i.qty}
        </p>
      ))}

      <h2 className="text-xl font-bold mt-4">Grand Total: Rs {total}</h2>

      <button
        onClick={placeOrder}
        className="mt-6 bg-green-500 px-8 py-3 rounded-lg font-bold"
      >
        Place Order
      </button>
    </motion.div>
  );
}
