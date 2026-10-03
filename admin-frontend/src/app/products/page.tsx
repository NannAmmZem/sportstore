"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Product } from "@/lib/types";

export default function ProductsPage() {
  const { token } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");

  async function load() {
    if (!token) return;
    try {
      setProducts(await api.products(token));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load products");
    }
  }

  useEffect(() => {
    load();
  }, [token]);

  async function remove(id: number) {
    if (!token || !confirm("Delete this product?")) return;
    await api.deleteProduct(token, id);
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Products</h1>
        <Link href="/products/new" className="rounded-full bg-admin-accent px-4 py-2 text-sm font-semibold text-black">
          New product
        </Link>
      </div>
      {error && <p className="text-red-400">{error}</p>}
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-admin-mute">
            <tr>
              <th className="px-2 py-2">Name</th>
              <th className="px-2 py-2">Price</th>
              <th className="px-2 py-2">Category</th>
              <th className="px-2 py-2">Active</th>
              <th className="px-2 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t border-admin-line">
                <td className="px-2 py-3">{product.name}</td>
                <td className="px-2 py-3">${Number(product.price).toFixed(2)}</td>
                <td className="px-2 py-3">{product.categoryName}</td>
                <td className="px-2 py-3">{product.active ? "Yes" : "No"}</td>
                <td className="px-2 py-3 space-x-3 text-right">
                  <Link href={`/products/${product.id}`} className="text-admin-accent">
                    Edit
                  </Link>
                  <button type="button" onClick={() => remove(product.id)} className="text-red-400">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
