"use client";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
}

export default function Admin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const addProduct = () => {
    if (!name || !price) return;

    setProducts([
      ...products,
      { id: Date.now(), name, price: Number(price) },
    ]);

    setName("");
    setPrice("");
  };

  const removeProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="container fade">
      <h1>Admin Panel</h1>

      <input
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={addProduct}>Add Product</button>

      {products.map((p) => (
        <div key={p.id} className="row">
          {p.name} — Rs {p.price}
          <button onClick={() => removeProduct(p.id)}>❌</button>
        </div>
      ))}
    </div>
  );
}
