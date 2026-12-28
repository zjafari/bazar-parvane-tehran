"use client";

import ProductCard from "@/components/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { useApp } from "@/lib/store";

export default function FeaturedProducts() {
  const { products, allBooths, hydrated } = useApp();
  if (!hydrated) return null;

  const featured = [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 8);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold sm:text-2xl">تازه‌های بازار پروانه</h2>
          <p className="mt-1 text-sm text-gray-600">
            محصولات تازه‌ی غرفه‌داران؛ از خوراکی خانگی تا صنایع دستی
          </p>
        </div>
        <ButtonLink href="/products" variant="secondary" size="sm">
          مشاهده‌ی همه‌ی محصولات
        </ButtonLink>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {featured.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            boothName={allBooths.find((booth) => booth.slug === product.boothSlug)?.name}
          />
        ))}
      </div>
    </section>
  );
}
