"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface Product {
  id: number;
  name: string;
  price: number;
}

interface CartItem extends Product {
  qty: number;
}

const products: Product[] = [
  { id: 1, name: "Basic Calculator", price: 500 },
  { id: 2, name: "Scientific Calculator", price: 1200 },
  { id: 3, name: "Smart Calculator", price: 2000 },
];

export default function Home() {
  const router = useRouter();

  const addToCart = (product: Product) => {
    const stored = localStorage.getItem("cart");
    const cart: CartItem[] = stored ? JSON.parse(stored) : [];

    const found = cart.find((i) => i.id === product.id);
    if (found) found.qty += 1;
    else cart.push({ ...product, qty: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-10"
    >
      <h1 className="text-4xl font-bold text-center mb-10">
        🧮 Calculator Store
      </h1>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {products.map((p) => (
          <motion.div
            key={p.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white text-black rounded-2xl p-6 shadow-xl flex flex-col items-center"
          >
            <h2 className="text-xl font-bold mb-2">{p.name}</h2>
            <p className="text-lg mb-4">Rs {p.price}</p>

            <button
              onClick={() => addToCart(p)}
              className="bg-black text-white px-6 py-2 rounded-lg hover:bg-slate-700 transition"
            >
              Add to Cart
            </button>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <button
          onClick={() => router.push("/cart")}
          className="bg-green-500 px-8 py-3 rounded-full font-bold hover:bg-green-600 transition"
        >
          Go to Cart 🛒
        </button>
      </div>
    </motion.div>
  );
}
