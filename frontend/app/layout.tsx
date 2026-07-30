import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marketplace Beauté",
  description: "Achetez et vendez vos produits de beauté préférés",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <header className="border-b bg-white px-6 py-4 flex items-center justify-between">
          <a href="/catalog" className="font-bold text-rose-700 text-lg">
            💄 Marketplace Beauté
          </a>
          <nav className="flex gap-4 text-sm">
            <a href="/catalog">Catalogue</a>
            <a href="/cart">Panier</a>
            <a href="/vendeur">Espace vendeur</a>
            <a href="/login">Connexion</a>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
