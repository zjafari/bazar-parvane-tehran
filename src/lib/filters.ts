import { getCategory } from "@/data/categories";
import type { Booth, Product } from "@/lib/types";
import { normalizeDigits } from "@/lib/validation";

export type ProductFilters = {
  q: string;
  category: string;
  subcategory: string;
  province: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
};

export const EMPTY_FILTERS: ProductFilters = {
  q: "",
  category: "",
  subcategory: "",
  province: "",
  minPrice: "",
  maxPrice: "",
  sort: "newest",
};

export function filtersFromSearchParams(
  params: Record<string, string | string[] | undefined>,
): ProductFilters {
  const pick = (key: string) => {
    const value = params[key];
    return typeof value === "string" ? value : "";
  };
  return {
    q: pick("q"),
    category: pick("category"),
    subcategory: pick("subcategory"),
    province: pick("province"),
    minPrice: pick("minPrice"),
    maxPrice: pick("maxPrice"),
    sort: pick("sort") || "newest",
  };
}

export function filtersToQuery(filters: ProductFilters): string {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.category) params.set("category", filters.category);
  if (filters.subcategory) params.set("subcategory", filters.subcategory);
  if (filters.province) params.set("province", filters.province);
  if (filters.minPrice.trim()) params.set("minPrice", filters.minPrice.trim());
  if (filters.maxPrice.trim()) params.set("maxPrice", filters.maxPrice.trim());
  if (filters.sort && filters.sort !== "newest") params.set("sort", filters.sort);
  const query = params.toString();
  return query ? `/products?${query}` : "/products";
}

export function parseFilterNumber(value: string): number | null {
  const normalized = normalizeDigits(value).replace(/[,٬\s]/g, "");
  if (!normalized) return null;
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed) || parsed < 0) return null;
  return parsed;
}

export function filterProducts(
  products: Product[],
  booths: Booth[],
  filters: ProductFilters,
): Product[] {
  const q = filters.q.trim().toLowerCase();
  const category = filters.category ? getCategory(filters.category) : undefined;
  const categoryId = category?.id ?? filters.category;
  const min = parseFilterNumber(filters.minPrice);
  const max = parseFilterNumber(filters.maxPrice);

  const result = products.filter((product) => {
    if (q) {
      const booth = booths.find((item) => item.slug === product.boothSlug);
      const haystack = `${product.title} ${booth?.name ?? ""}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (filters.category && product.categoryId !== categoryId) return false;
    if (filters.subcategory && product.subcategoryId !== filters.subcategory) return false;
    if (filters.province) {
      const booth = booths.find((item) => item.slug === product.boothSlug);
      if (!booth || booth.province !== filters.province) return false;
    }
    if (min !== null && product.price < min) return false;
    if (max !== null && product.price > max) return false;
    return true;
  });

  if (filters.sort === "cheapest") {
    result.sort((a, b) => a.price - b.price);
  } else if (filters.sort === "most-expensive") {
    result.sort((a, b) => b.price - a.price);
  } else {
    result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  return result;
}
