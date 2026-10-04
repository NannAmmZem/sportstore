"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { MediaItem } from "@/lib/types";

export default function MediaPage() {
  const { token } = useAuth();
  const [list, setList] = useState<MediaItem[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    api
      .media(token)
      .then(setList)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load media"));
  }, [token]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.filter((item) => !q || item.productName.toLowerCase().includes(q));
  }, [list, query]);

  return (
    <div>
      <h1 className="va-title">Media</h1>
      <p className="va-sub">{list.length} catalog images from Cloudinary and product records</p>
      {error ? <p className="va-error">{error}</p> : null}
      <div className="va-filters">
        <input className="va-input" placeholder="Search product" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="va-media-grid">
        {visible.slice(0, 80).map((item) => (
          <article key={`${item.slug}-${item.imageUrl}`} className="va-media-card">
            <img src={item.imageUrl} alt={item.productName} />
            <p>{item.productName}</p>
          </article>
        ))}
      </div>
      {visible.length > 80 ? <p className="va-muted">Showing 80 images. Search to refine.</p> : null}
    </div>
  );
}
