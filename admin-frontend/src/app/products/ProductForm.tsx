"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Category, Product } from "@/lib/types";

type Props = {
  product?: Product;
};

export function ProductForm({ product }: Props) {
  const { token } = useAuth();
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: product?.name || "",
    slug: product?.slug || "",
    description: product?.description || "",
    price: product ? String(product.price) : "",
    imageUrl: product?.imageUrl || "",
    gender: product?.gender || "UNISEX",
    categoryId: product ? String(product.categoryId) : "",
    featured: product?.featured || false,
    active: product?.active ?? true,
    variantsText: product?.variants?.length
      ? product.variants.map((v) => `${v.size},${v.color},${v.stock}`).join("\n")
      : "M,Black,10",
  });

  useEffect(() => {
    if (!token) return;
    api.categories(token).then((cats) => {
      setCategories(cats);
      if (!form.categoryId && cats[0]) {
        setForm((prev) => ({ ...prev, categoryId: String(cats[0].id) }));
      }
    });
  }, [token]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const variants = form.variantsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [size, color, stock] = line.split(",").map((part) => part.trim());
          return { size, color, stock: Number(stock || 0) };
        });

      const body = {
        name: form.name,
        slug: form.slug || undefined,
        description: form.description,
        price: Number(form.price),
        imageUrl: form.imageUrl,
        gender: form.gender,
        categoryId: Number(form.categoryId),
        featured: form.featured,
        active: form.active,
        variants,
      };

      if (product) {
        await api.updateProduct(token, product.id, body);
      } else {
        await api.createProduct(token, body);
      }
      router.push("/products");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-4">
      {(
        [
          ["name", "Name"],
          ["slug", "Slug (optional)"],
          ["description", "Description"],
          ["price", "Price"],
          ["imageUrl", "Image URL"],
        ] as const
      ).map(([key, label]) => (
        <input
          key={key}
          className="w-full rounded-xl border border-admin-line bg-admin-bg px-4 py-3 outline-none focus:border-admin-accent"
          placeholder={label}
          value={form[key]}
          onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
          required={key !== "slug"}
        />
      ))}
      <select
        className="w-full rounded-xl border border-admin-line bg-admin-bg px-4 py-3"
        value={form.gender}
        onChange={(e) => setForm((prev) => ({ ...prev, gender: e.target.value }))}
      >
        {["MEN", "WOMEN", "KIDS", "UNISEX"].map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
      <select
        className="w-full rounded-xl border border-admin-line bg-admin-bg px-4 py-3"
        value={form.categoryId}
        onChange={(e) => setForm((prev) => ({ ...prev, categoryId: e.target.value }))}
        required
      >
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <textarea
        className="min-h-28 w-full rounded-xl border border-admin-line bg-admin-bg px-4 py-3 outline-none focus:border-admin-accent"
        placeholder="Variants: size,color,stock (one per line)"
        value={form.variantsText}
        onChange={(e) => setForm((prev) => ({ ...prev, variantsText: e.target.value }))}
      />
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={form.featured}
          onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
        />
        Featured
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={form.active}
          onChange={(e) => setForm((prev) => ({ ...prev, active: e.target.checked }))}
        />
        Active
      </label>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-admin-accent px-6 py-3 font-semibold text-black disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save product"}
      </button>
    </form>
  );
}
