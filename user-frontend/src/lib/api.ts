import type { AuthResponse, Cart, Category, Order, Product } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string | null;
  /** Seconds to cache public GET responses. Auth/mutations stay uncached. */
  revalidate?: number;
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  const method = options.method || "GET";
  const isPublicGet = method === "GET" && !options.token;
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
    ...(isPublicGet
      ? { next: { revalidate: options.revalidate ?? 120 } }
      : { cache: "no-store" as const }),
  });

  if (!res.ok) {
    let message = "Request failed";
    try {
      const data = await res.json();
      message = data.message || message;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }

  if (res.status === 204) {
    return undefined as T;
  }
  return res.json();
}

export const api = {
  login: (email: string, password: string) =>
    request<AuthResponse>("/api/auth/login", { method: "POST", body: { email, password } }),
  register: (email: string, password: string, fullName: string) =>
    request<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: { email, password, fullName },
    }),
  categories: () => request<Category[]>("/api/categories"),
  products: (params?: { category?: string; gender?: string; q?: string }) => {
    const search = new URLSearchParams();
    if (params?.category) search.set("category", params.category);
    if (params?.gender) search.set("gender", params.gender);
    if (params?.q) search.set("q", params.q);
    const qs = search.toString();
    return request<Product[]>(`/api/products${qs ? `?${qs}` : ""}`);
  },
  featured: () => request<Product[]>("/api/products/featured"),
  product: (slug: string) => request<Product>(`/api/products/${slug}`),
  cart: (token: string) => request<Cart>("/api/cart", { token }),
  addToCart: (token: string, variantId: number, quantity: number) =>
    request<Cart>("/api/cart/items", {
      method: "POST",
      token,
      body: { variantId, quantity },
    }),
  updateCartItem: (token: string, itemId: number, quantity: number) =>
    request<Cart>(`/api/cart/items/${itemId}`, {
      method: "PATCH",
      token,
      body: { quantity },
    }),
  removeCartItem: (token: string, itemId: number) =>
    request<Cart>(`/api/cart/items/${itemId}`, { method: "DELETE", token }),
  checkout: (
    token: string,
    payload: {
      shippingName: string;
      shippingAddress: string;
      shippingCity: string;
      shippingPostalCode: string;
      shippingCountry: string;
    }
  ) => request<Order>("/api/orders", { method: "POST", token, body: payload }),
  myOrders: (token: string) => request<Order[]>("/api/orders/me", { token }),
};
