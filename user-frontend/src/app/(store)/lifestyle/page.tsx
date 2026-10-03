import { ShopListing } from "@/components/catalog/ShopListing";

export const dynamic = "force-dynamic";

export default async function LifestylePage() {
  return <ShopListing collection="lifestyle" />;
}
