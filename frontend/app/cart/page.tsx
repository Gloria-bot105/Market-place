"use client";

import { api } from "@/lib/api";
import { useState } from "react";

// TODO: remplacer par un vrai state global (Zustand/Context) partagé avec les fiches produit
export default function CartPage() {
  const [items] = useState<{ product_id: number; quantity: number; title: string; price: number }[]>([]);
  const [loading, setLoading] = useState(false);

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  async function handleCheckout() {
    setLoading(true);
    try {
      const { checkout_url } = await api.checkout(
        items.map((i) => ({ product_id: i.product_id, quantity: i.quantity }))
      );
      window.location.href = checkout_url;
    } catch (e) {
      alert("Erreur lors du paiement, réessaie.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Mon panier</h1>
      {items.length === 0 ? (
        <p className="text-gray-500">Ton panier est vide.</p>
      ) : (
        <>
          <ul className="divide-y">
            {items.map((i) => (
              <li key={i.product_id} className="py-3 flex justify-between">
                <span>{i.title} x{i.quantity}</span>
                <span>{(i.price * i.quantity).toFixed(2)} €</span>
              </li>
            ))}
          </ul>
          <p className="text-right font-bold mt-4">Total : {total.toFixed(2)} €</p>
          <button
            onClick={handleCheckout}
            disabled={loading}
            className="mt-4 bg-rose-600 text-white px-6 py-3 rounded-lg hover:bg-rose-700 disabled:opacity-50"
          >
            {loading ? "Redirection..." : "Payer avec Stripe"}
          </button>
        </>
      )}
    </div>
  );
}
