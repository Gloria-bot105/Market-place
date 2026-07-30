import Link from "next/link";

async function getProducts() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";
  const res = await fetch(`${API_URL}/products/`, { cache: "no-store" });
  if (!res.ok) return [];
  const data = await res.json();
  return Array.isArray(data) ? data : data.results ?? [];
}

export default async function CatalogPage() {
  const products = await getProducts();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Catalogue</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p: any) => (
          <Link
            key={p.id}
            href={`/product/${p.id}`}
            className="border rounded-lg p-4 bg-white hover:shadow-md transition"
          >
            <div className="aspect-square bg-rose-50 rounded mb-2" />
            <p className="font-medium truncate">{p.title}</p>
            <p className="text-rose-700 font-semibold">{p.price} €</p>
          </Link>
        ))}
        {products.length === 0 && (
          <p className="text-gray-500 col-span-full">
            Aucun produit pour le moment — lance le back Django pour voir le catalogue se remplir.
          </p>
        )}
      </div>
    </div>
  );
}
