"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const router = useRouter();

  const login = () => {
    if (password === "admin123") {
      localStorage.setItem("admin", "true");
      router.push("/admin");
    } else {
      alert("Wrong Password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="bg-slate-800 p-8 rounded-xl w-80">
        <h1 className="text-2xl font-bold mb-4 text-center">Admin Login</h1>

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-4 rounded text-black"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-green-500 py-2 rounded font-bold"
        >
          Login
        </button>
      </div>
    </div>
  );
}
