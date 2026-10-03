"use client";

import { useEffect, useState } from "react";
import { ProductListing } from "@/components/catalog/ProductListing";
import { api } from "@/lib/api";
import { getWishlist } from "@/lib/wishlist";
import { plpMetaFromQuery } from "@/lib/plp";
import type { Product } from "@/lib/types";

export default function WishlistPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const slugs = getWishlist();
    api
      .products()
      .then((all) => setProducts(all.filter((p) => slugs.includes(p.slug))))
      .catch(() => setProducts([]))
      .finally(() => setReady(true));
  }, []);

  const meta = plpMetaFromQuery({ q: "Wishlist" });
  meta.title = "WISHLIST";
  meta.crumb = "Wishlist";

  if (!ready) {
    return (
      <div className="vanna-plp">
        <div className="vanna-plp-wrap">
          <h1 className="vanna-plp-title">Wishlist</h1>
          <p className="vanna-plp-empty">Loading...</p>
        </div>
      </div>
    );
  }

  return <ProductListing products={products} meta={meta} />;
}
