/**
 * Petit client HTTP pour parler à l'API Django.
 * Le token JWT est stocké en localStorage pour aller vite (à durcir plus tard
 * avec un cookie httpOnly si le temps le permet).
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("access_token");
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const errorBody = await res.text();
    throw new Error(`API error ${res.status}: ${errorBody}`);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

// ---- Types ----
export type Category = { id: number; name: string; slug: string };

export type Product = {
  id: number;
  title: string;
  description: string;
  price: string;
  stock: number;
  image: string | null;
  is_available: boolean;
  category: Category | null;
  seller_username: string;
};

// ---- Endpoints ----
export const api = {
  login: (email: string, password: string) =>
    apiFetch<{ access: string; refresh: string }>("/auth/login/", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  register: (data: {
    username: string;
    email: string;
    password: string;
    is_seller: boolean;
    shop_name?: string;
  }) =>
    apiFetch("/auth/register/", { method: "POST", body: JSON.stringify(data) }),

  getProducts: (params?: { category?: string; search?: string; mine?: boolean }) => {
    const qs = new URLSearchParams();
    if (params?.category) qs.set("category__slug", params.category);
    if (params?.search) qs.set("search", params.search);
    if (params?.mine) qs.set("mine", "true");
    const query = qs.toString();
    return apiFetch<Product[] | { results: Product[] }>(
      `/products/${query ? `?${query}` : ""}`
    );
  },

  getProduct: (id: number | string) => apiFetch<Product>(`/products/${id}/`),

  getCategories: () => apiFetch<Category[]>("/categories/"),

  createProduct: (data: Partial<Product> & { category_id: number }) =>
    apiFetch<Product>("/products/", { method: "POST", body: JSON.stringify(data) }),

  checkout: (items: { product_id: number; quantity: number }[]) =>
    apiFetch<{ checkout_url: string; order_id: number }>("/orders/checkout/", {
      method: "POST",
      body: JSON.stringify({ items }),
    }),

  myOrders: () => apiFetch("/orders/mine/"),
};
