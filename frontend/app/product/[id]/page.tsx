async function getProduct(id: string) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";
  const res = await fetch(`${API_URL}/products/${id}/`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);

  if (!product) return <p>Produit introuvable.</p>;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="aspect-square bg-rose-50 rounded-lg" />
      <div>
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="text-rose-700 text-xl font-semibold my-2">{product.price} €</p>
        <p className="text-gray-600 mb-4">{product.description}</p>
        <p className="text-sm text-gray-400 mb-6">Vendu par {product.seller_username}</p>
        <button className="bg-rose-600 text-white px-6 py-3 rounded-lg hover:bg-rose-700">
          Ajouter au panier
        </button>
      </div>
    </div>
  );
}
