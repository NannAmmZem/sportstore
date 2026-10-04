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
    <div>
      <div className="va-row">
        <div>
          <h1 className="va-title">Products</h1>
          <p className="va-sub">{products.length} in catalog</p>
        </div>
        <Link href="/products/new" className="va-btn">
          New product
        </Link>
      </div>
      {error ? <p className="va-error">{error}</p> : null}
      <div className="va-table-wrap">
        <table className="va-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Active</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>${Number(product.price).toFixed(2)}</td>
                <td>{product.categoryName}</td>
                <td>{product.active ? "Yes" : "No"}</td>
                <td className="right">
                  <Link href={`/products/${product.id}`}>Edit</Link>
                  <button type="button" className="va-btn va-btn-danger" onClick={() => remove(product.id)}>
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
