"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export default function DashboardPage() {
  const { token } = useAuth();
  const [counts, setCounts] = useState({ products: 0, categories: 0, orders: 0 });
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    Promise.all([api.products(token), api.categories(token), api.orders(token)])
      .then(([products, categories, orders]) => {
        setCounts({
          products: products.length,
          categories: categories.length,
          orders: orders.length,
        });
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load dashboard"));
  }, [token]);

  const cards = [
    { label: "Products", value: counts.products },
    { label: "Categories", value: counts.categories },
    { label: "Orders", value: counts.orders },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      {error && <p className="text-red-400">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-admin-line bg-admin-bg p-5">
            <p className="text-sm uppercase tracking-[0.18em] text-admin-mute">{card.label}</p>
            <p className="mt-3 text-4xl font-bold text-admin-accent">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
