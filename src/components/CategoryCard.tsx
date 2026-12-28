import Link from "next/link";
import {
  Cookie,
  Gem,
  Palette,
  Pencil,
  Shirt,
  ShoppingBag,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { Category } from "@/lib/types";

const categoryIcons: Record<string, LucideIcon> = {
  "homemade-food": Cookie,
  decor: Palette,
  "women-clothing": Shirt,
  "handmade-bag": ShoppingBag,
  accessories: Gem,
  stationery: Pencil,
  cosmetics: Sparkles,
};

export default function CategoryCard({ category }: { category: Category }) {
  const Icon = categoryIcons[category.id] ?? Sparkles;
  const subtitle =
    category.subcategories.length > 0
      ? category.subcategories
          .slice(0, 3)
          .map((sub) => sub.title)
          .join("، ")
      : "دست‌ساز و خانگی";

  return (
    <Link
      href={`/products?category=${category.slug}`}
      className="group relative block overflow-hidden rounded-2xl shadow-md ring-1 ring-black/5 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden bg-linear-to-br from-primary/30 via-bg to-accent/40">
        {category.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={category.image}
            alt={category.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            role="img"
            aria-label={category.title}
            className="flex h-full w-full items-center justify-center"
          >
            <Icon className="h-10 w-10 text-ink" aria-hidden="true" />
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent"
        />
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-bg/90 shadow-sm">
          <Icon className="h-4 w-4 text-ink" aria-hidden="true" />
        </span>
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-3.5 text-white sm:p-4">
          <span className="text-sm font-extrabold leading-6 sm:text-base">{category.title}</span>
          <span className="line-clamp-1 text-[11px] text-white/85">{subtitle}</span>
        </div>
      </div>
    </Link>
  );
}
