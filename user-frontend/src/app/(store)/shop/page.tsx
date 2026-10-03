import { ShopListing } from "@/components/catalog/ShopListing";

type SearchParams = Promise<{ category?: string; gender?: string; q?: string }>;

export const dynamic = "force-dynamic";

export default async function ShopPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  return <ShopListing category={params.category} gender={params.gender} q={params.q} />;
}
