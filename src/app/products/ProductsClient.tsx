"use client";

import Filters from "@/components/Filters";
import ProductCard from "@/components/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { getCategory } from "@/data/categories";
import { filterProducts, type ProductFilters } from "@/lib/filters";
import { formatNumber } from "@/lib/format";
import { useApp } from "@/lib/store";

export default function ProductsClient({ initialFilters }: { initialFilters: ProductFilters }) {
  const { products, allBooths, hydrated } = useApp();
  const results = hydrated ? filterProducts(products, allBooths, initialFilters) : [];
  const category = getCategory(initialFilters.category);
  const query = initialFilters.q.trim();
  const title = query
    ? `نتایج جستجو برای «${query}»`
    : category
      ? category.title
      : "همه‌ی محصولات";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <h1 className="text-xl font-extrabold sm:text-2xl">{title}</h1>
        {hydrated ? (
          <p className="text-sm text-gray-500">{formatNumber(results.length)} محصول</p>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside>
          <div className="rounded-2xl bg-bg p-4 shadow-md">
            <Filters
              key={`${initialFilters.q}|${initialFilters.minPrice}|${initialFilters.maxPrice}`}
              filters={initialFilters}
            />
          </div>
        </aside>

        <div>
          {!hydrated ? (
            <p className="py-12 text-center text-sm text-gray-500">در حال بارگذاری...</p>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-gray-300 px-4 py-14 text-center">
              <p className="text-sm text-gray-600">محصولی با این فیلترها پیدا نشد</p>
              <ButtonLink href="/products" variant="secondary">
                پاک کردن فیلترها
              </ButtonLink>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {results.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  boothName={allBooths.find((booth) => booth.slug === product.boothSlug)?.name}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
