import ProductsClient from "./ProductsClient";
import { filtersFromSearchParams } from "@/lib/filters";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  return <ProductsClient initialFilters={filtersFromSearchParams(params)} />;
}
