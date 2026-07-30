"use client";

import { api } from "@/lib/api";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    is_seller: false,
    shop_name: "",
  });
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await api.register(form);
      router.push("/login");
    } catch {
      setError("Inscription impossible, vérifie les champs.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Créer un compte</h1>
      {error && <p className="text-red-600 text-sm">{error}</p>}
      <input
        placeholder="Nom d'utilisateur"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
        className="w-full border rounded p-2"
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="w-full border rounded p-2"
        required
      />
      <input
        type="password"
        placeholder="Mot de passe"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        className="w-full border rounded p-2"
        required
      />
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={form.is_seller}
          onChange={(e) => setForm({ ...form, is_seller: e.target.checked })}
        />
        Je veux aussi vendre des produits
      </label>
      {form.is_seller && (
        <input
          placeholder="Nom de la boutique"
          value={form.shop_name}
          onChange={(e) => setForm({ ...form, shop_name: e.target.value })}
          className="w-full border rounded p-2"
        />
      )}
      <button className="w-full bg-rose-600 text-white py-2 rounded hover:bg-rose-700">
        S'inscrire
      </button>
    </form>
  );
}
