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

export default function Cart() {
  const router = useRouter();
  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem("cart");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (error) {
        console.error("Error parsing cart from localStorage:", error);
        return []; // Reset to empty cart if parsing fails
      }
    }
    return [];
  });

  const updateQty = (id: number, delta: number) => {
    const updated = cart.map((i) =>
      i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i
    );
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <motion.div
      initial={{ x: 100 }}
      animate={{ x: 0 }}
      className="min-h-screen bg-slate-900 text-white p-10"
    >
      <h1 className="text-3xl font-bold mb-6">🛒 Your Cart</h1>

      <div className="space-y-4 max-w-xl">
        {cart.map((i) => (
          <div
            key={i.id}
            className="flex justify-between items-center bg-slate-800 p-4 rounded-xl"
          >
            <span>{i.name}</span>

            <div className="flex items-center gap-3">
              <button
                onClick={() => updateQty(i.id, -1)}
                className="px-3 py-1 bg-red-500 rounded"
              >
                −
              </button>
              <span>{i.qty}</span>
              <button
                onClick={() => updateQty(i.id, 1)}
                className="px-3 py-1 bg-green-500 rounded"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl mt-6 font-bold">Total: Rs {total}</h2>

      <button
        onClick={() => router.push("/checkout")}
        className="mt-6 bg-green-500 px-8 py-3 rounded-lg font-bold"
      >
        Checkout
      </button>
    </motion.div>
  );
}
