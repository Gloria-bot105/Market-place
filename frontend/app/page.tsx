import Link from "next/link";

export default function HomePage() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold mb-4">Tous vos essentiels beauté, entre particuliers</h1>
      <p className="text-gray-600 mb-8">
        Gloss, crayons, blush... achetez et revendez en toute simplicité.
      </p>
      <Link
        href="/catalog"
        className="bg-rose-600 text-white px-6 py-3 rounded-lg hover:bg-rose-700"
      >
        Voir le catalogue
      </Link>
    </div>
  );
}
