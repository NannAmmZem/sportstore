import { ProductListing } from "@/components/catalog/ProductListing";
import { api } from "@/lib/api";
import { plpMetaFromQuery, type PlpQuery } from "@/lib/plp";
import type { Product } from "@/lib/types";

export async function ShopListing(query: PlpQuery) {
  const meta = plpMetaFromQuery(query);
  const products = await api
    .products({
      category: query.collection === "lifestyle" ? undefined : query.category,
      gender: query.gender,
      q: query.q,
    })
    .catch(() => [] as Product[]);

  return <ProductListing products={products} meta={meta} />;
}
