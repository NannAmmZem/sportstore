"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Product } from "@/lib/types";
import { ProductForm } from "../ProductForm";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const { token } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    api
      .products(token)
      .then((products) => {
        const found = products.find((p) => String(p.id) === params.id);
        if (!found) throw new Error("Product not found");
        setProduct(found);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load product"));
  }, [token, params.id]);

  if (error) return <p className="va-error">{error}</p>;
  if (!product) return <p className="va-muted">Loading...</p>;

  return (
    <div>
      <h1 className="va-title">Edit product</h1>
      <p className="va-sub">{product.name}</p>
      <ProductForm product={product} />
    </div>
  );
}
