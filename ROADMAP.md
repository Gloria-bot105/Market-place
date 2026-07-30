# Roadmap — Marketplace Beauté (2 semaines)

Répartition par **verticale complète** (front + back), pas par couche technique :

- **Personne A → Espace Vendeur** (front Next.js + endpoints Django liés)
- **Personne B → Espace Utilisateur/Acheteur** (front Next.js + endpoints Django liés)

Avec seulement 2 semaines, l'objectif n'est **pas** de tout faire parfaitement,
mais d'avoir un parcours complet qui fonctionne : un vendeur publie un produit,
un acheteur le trouve, le paie, le stock se met à jour. Tout le reste (historique,
filtres avancés, jolies pages d'erreur...) passe après si le temps le permet.

---

## Jour 0 (avant de coder) — Socle commun, à faire à deux (quelques heures max)

- [ ] Setup Django + DRF + JWT + CORS, projet Next.js + Tailwind (squelette déjà généré ✅)
- [ ] Modèles `User` (is_seller), `Category`, `Product`, `Order`/`OrderItem` — validés ensemble, **on n'y retouche plus après**
- [ ] `.env` configurés (DB, clés Stripe test), CORS ok
- [ ] Contrat d'API écrit (routes + format JSON) pour ne pas se resynchroniser après
- [ ] Chacun a un compte de test (un vendeur, un acheteur) et les deux projets tournent en local

**Ne pas dépasser une demi-journée là-dessus.** Le reste du temps est compté.

---

## Semaine 1 — Construire le parcours complet (version minimale)

### Personne A — Vendeur
- Jour 1-2 : `POST/PATCH/DELETE /api/products/` (propriétaire uniquement) + page `/vendeur` (liste "mes annonces", déjà scaffoldée ✅)
- Jour 3-4 : page `/vendeur/produits/nouveau` (déjà scaffoldée ✅) branchée à l'API + upload d'une image
- Jour 5 : Django Admin activé pour visualiser/corriger les données rapidement (pas besoin de coder plus d'UI admin)

### Personne B — Utilisateur/Acheteur
- Jour 1-2 : `GET /api/products/` + `/api/categories/` + page `/catalog` (déjà scaffoldée ✅) branchée aux vraies données
- Jour 3-4 : page `/product/[id]` (déjà scaffoldée ✅) + panier simple (state local, pas encore Stripe)
- Jour 5 : `POST /api/orders/checkout/` (déjà scaffoldé côté back ✅) branché au bouton "Payer", redirection Stripe Checkout

**Fin de semaine 1 — test croisé obligatoire** : A crée un produit → B doit le voir dans le catalogue et pouvoir lancer un paiement (même si le webhook n'est pas encore branché).

---

## Semaine 2 — Paiement de bout en bout + finitions

### Personne A — Vendeur
- Jour 6-7 : le stock se décrémente bien après une vente, statut "vendu"/"indisponible" visible
- Jour 8 : petite page "commandes reçues" (liste simple : produit, acheteur, montant)
- Jour 9-10 : gestion des cas limites (stock à 0, produit désactivé), responsive mobile de l'espace vendeur

### Personne B — Utilisateur/Acheteur
- Jour 6-7 : webhook Stripe (déjà scaffoldé côté back ✅) testé en local avec `stripe listen`, page succès/annulation (déjà scaffoldée ✅)
- Jour 8 : page "mes commandes" (historique simple)
- Jour 9-10 : gestion des erreurs (paiement annulé, stock insuffisant), responsive mobile du catalogue/panier

### Ensemble — Jour 10 (dernier jour)
- [ ] Déploiement backend (Render/Railway) + frontend (Vercel)
- [ ] Jeu de données de démo (5-10 produits, 1 vendeur, 1 acheteur)
- [ ] Répétition de la démo : chacun présente sa verticale

---

## Ce qu'on ne fait PAS si le temps manque (à couper en premier)
- Multi-images par produit → une seule image suffit
- Filtres avancés (tri prix, pagination) → une simple liste suffit
- Historique de revenus vendeur détaillé → une liste de commandes brute suffit
- Design très abouti → un rendu propre avec Tailwind par défaut suffit très bien pour une démo de stage

## Répartition en un coup d'œil

| | Personne A (Vendeur) | Personne B (Acheteur) |
|---|---|---|
| Back Django | `catalog` (CRUD produit, permissions, stock) | `orders` (checkout, webhook Stripe) |
| Front Next.js | `/vendeur`, `/vendeur/produits/*` | `/catalog`, `/product/[id]`, `/cart`, `/mes-commandes` |
| Commun (jour 0) | `users` (auth, modèle User) | |

## Conseils pour tenir les 2 semaines
- Le contrat d'API se fige au jour 0 — ne le renégociez plus après, sinon vous perdez un temps que vous n'avez pas
- Branches Git séparées (`feature/vendeur`, `feature/acheteur`) + un point de sync rapide chaque soir (10 min suffisent) pour éviter les mauvaises surprises en fin de semaine 1
- En cas de retard, coupez dans la liste "ce qu'on ne fait pas" plutôt que de rogner sur le paiement ou l'auth, qui sont le cœur du projet
