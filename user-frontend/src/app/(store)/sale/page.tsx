import { ShopListing } from "@/components/catalog/ShopListing";

type SearchParams = Promise<{ category?: string; gender?: string }>;

export const dynamic = "force-dynamic";

export default async function SalePage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  return <ShopListing collection="sale" category={params.category} gender={params.gender} />;
}
