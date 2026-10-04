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
    <div>
      <h1 className="va-title">Dashboard</h1>
      <p className="va-sub">Catalog overview</p>
      {error ? <p className="va-error">{error}</p> : null}
      <div className="va-stats">
        {cards.map((card) => (
          <div key={card.label} className="va-stat">
            <span>{card.label}</span>
            <strong>{card.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
