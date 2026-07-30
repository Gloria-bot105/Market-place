"use client";

import { api, Product } from "@/lib/api";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function VendeurDashboard() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    api.getProducts({ mine: true }).then((data) => {
      setProducts(Array.isArray(data) ? data : data.results ?? []);
    });
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Mes annonces</h1>
        <Link
          href="/vendeur/produits/nouveau"
          className="bg-rose-600 text-white px-4 py-2 rounded-lg hover:bg-rose-700"
        >
          + Nouvelle annonce
        </Link>
      </div>
      <table className="w-full bg-white rounded-lg overflow-hidden">
        <thead className="bg-rose-50 text-left text-sm">
          <tr>
            <th className="p-3">Produit</th>
            <th className="p-3">Prix</th>
            <th className="p-3">Stock</th>
            <th className="p-3">Statut</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-3">{p.title}</td>
              <td className="p-3">{p.price} €</td>
              <td className="p-3">{p.stock}</td>
              <td className="p-3">{p.is_available ? "En vente" : "Indisponible"}</td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td colSpan={4} className="p-4 text-center text-gray-500">
                Aucune annonce pour le moment.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
