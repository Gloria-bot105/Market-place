"use client";

import { api, Category } from "@/lib/api";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function NewProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    stock: "1",
    category_id: "",
  });

  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await api.createProduct({
      title: form.title,
      description: form.description,
      price: form.price as any,
      stock: Number(form.stock) as any,
      category_id: Number(form.category_id),
    });
    router.push("/vendeur");
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      <h1 className="text-2xl font-bold">Nouvelle annonce</h1>
      <input
        placeholder="Titre du produit"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="w-full border rounded p-2"
        required
      />
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="w-full border rounded p-2"
        rows={4}
      />
      <div className="flex gap-4">
        <input
          type="number"
          step="0.01"
          placeholder="Prix (€)"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="w-full border rounded p-2"
          required
        />
        <input
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
          className="w-full border rounded p-2"
          required
        />
      </div>
      <select
        value={form.category_id}
        onChange={(e) => setForm({ ...form, category_id: e.target.value })}
        className="w-full border rounded p-2"
        required
      >
        <option value="">Choisir une catégorie</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <button className="w-full bg-rose-600 text-white py-2 rounded hover:bg-rose-700">
        Publier l'annonce
      </button>
    </form>
  );
}
