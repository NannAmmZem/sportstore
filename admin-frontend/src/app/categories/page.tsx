"use client";

import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Category } from "@/lib/types";

export default function CategoriesPage() {
  const { token } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  async function load() {
    if (!token) return;
    setCategories(await api.categories(token));
  }

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : "Failed to load"));
  }, [token]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!token) return;
    try {
      await api.createCategory(token, { name, description });
      setName("");
      setDescription("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Create failed");
    }
  }

  async function remove(id: number) {
    if (!token || !confirm("Delete category?")) return;
    await api.deleteCategory(token, id);
    await load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Categories</h1>
      {error && <p className="text-red-400">{error}</p>}
      <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
        <input
          className="rounded-xl border border-admin-line bg-admin-bg px-4 py-3"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          className="rounded-xl border border-admin-line bg-admin-bg px-4 py-3"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit" className="rounded-full bg-admin-accent px-5 py-3 font-semibold text-black">
          Add
        </button>
      </form>
      <ul className="space-y-3">
        {categories.map((category) => (
          <li
            key={category.id}
            className="flex items-center justify-between rounded-xl border border-admin-line bg-admin-bg px-4 py-3"
          >
            <div>
              <p className="font-semibold">{category.name}</p>
              <p className="text-sm text-admin-mute">/{category.slug}</p>
            </div>
            <button type="button" onClick={() => remove(category.id)} className="text-sm text-red-400">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
