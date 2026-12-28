"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { categories, getCategory } from "@/data/categories";
import { provinces } from "@/data/provinces";
import { filtersToQuery, type ProductFilters } from "@/lib/filters";
import Button from "@/components/ui/Button";

const fieldClass =
  "h-11 w-full rounded-xl border border-gray-300 bg-bg px-3 text-sm outline-none focus:border-primary";

const sortOptions = [
  { value: "newest", label: "جدیدترین" },
  { value: "cheapest", label: "ارزان‌ترین" },
  { value: "most-expensive", label: "گران‌ترین" },
];

function chipClass(active: boolean): string {
  return `rounded-full px-3 py-1 text-xs font-medium transition-colors ${
    active ? "bg-primary text-ink" : "bg-accent/20 text-ink hover:bg-accent/40"
  }`;
}

export default function Filters({ filters }: { filters: ProductFilters }) {
  const router = useRouter();
  const [q, setQ] = useState(filters.q);
  const [minPrice, setMinPrice] = useState(filters.minPrice);
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice);

  const go = (next: ProductFilters) => {
    router.push(filtersToQuery(next));
  };

  const selectedCategory = getCategory(filters.category);

  return (
    <div className="flex flex-col gap-4">
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          go({ ...filters, q, minPrice, maxPrice });
        }}
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="filters-q" className="text-sm font-medium">
            جستجو
          </label>
          <input
            id="filters-q"
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="نام محصول یا غرفه..."
            className={fieldClass}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="filters-min" className="text-xs font-medium">
              حداقل قیمت
            </label>
            <input
              id="filters-min"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              inputMode="numeric"
              placeholder="تومان"
              className={fieldClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="filters-max" className="text-xs font-medium">
              حداکثر قیمت
            </label>
            <input
              id="filters-max"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              inputMode="numeric"
              placeholder="تومان"
              className={fieldClass}
            />
          </div>
        </div>
        <Button type="submit" size="sm">
          جستجو
        </Button>
      </form>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="filters-category" className="text-sm font-medium">
          دسته‌بندی
        </label>
        <select
          id="filters-category"
          value={filters.category}
          onChange={(event) =>
            go({ ...filters, category: event.target.value, subcategory: "" })
          }
          className={fieldClass}
        >
          <option value="">همه‌ی دسته‌ها</option>
          {categories.map((category) => (
            <option key={category.id} value={category.slug}>
              {category.title}
            </option>
          ))}
        </select>
      </div>

      {selectedCategory && selectedCategory.subcategories.length > 0 ? (
        <div className="flex flex-wrap gap-2" aria-label="زیردسته‌ها">
          <Link href={filtersToQuery({ ...filters, subcategory: "" })} className={chipClass(filters.subcategory === "")}>
            همه
          </Link>
          {selectedCategory.subcategories.map((sub) => (
            <Link
              key={sub.id}
              href={filtersToQuery({ ...filters, subcategory: sub.id })}
              className={chipClass(filters.subcategory === sub.id)}
            >
              {sub.title}
            </Link>
          ))}
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="filters-province" className="text-sm font-medium">
          استان
        </label>
        <select
          id="filters-province"
          value={filters.province}
          onChange={(event) => go({ ...filters, province: event.target.value })}
          className={fieldClass}
        >
          <option value="">همه‌ی استان‌ها</option>
          {provinces.map((province) => (
            <option key={province} value={province}>
              {province}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="filters-sort" className="text-sm font-medium">
          مرتب‌سازی
        </label>
        <select
          id="filters-sort"
          value={sortOptions.some((option) => option.value === filters.sort) ? filters.sort : "newest"}
          onChange={(event) => go({ ...filters, sort: event.target.value })}
          className={fieldClass}
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <Link href="/products" className="text-xs font-medium text-gray-500 underline hover:text-ink">
        پاک کردن فیلترها
      </Link>
    </div>
  );
}
