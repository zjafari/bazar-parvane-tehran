"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import Button from "@/components/ui/Button";
import { categories } from "@/data/categories";
import { provinces } from "@/data/provinces";
import { EMPTY_FILTERS, filtersToQuery } from "@/lib/filters";

const selectClass =
  "h-11 w-full rounded-xl border border-gray-200 bg-bg px-2.5 text-xs outline-none focus:border-primary sm:w-32 sm:rounded-none sm:border-0 sm:border-r sm:bg-transparent sm:px-3";

export default function SearchBar() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [province, setProvince] = useState("");

  return (
    <form
      className="w-full rounded-2xl bg-bg/95 p-2 shadow-lg ring-1 ring-black/5 sm:rounded-full sm:p-1.5"
      onSubmit={(event) => {
        event.preventDefault();
        router.push(filtersToQuery({ ...EMPTY_FILTERS, q, category, province }));
      }}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-2 px-3">
          <Search className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
          <label htmlFor="home-search-q" className="sr-only">
            جستجوی محصول یا غرفه
          </label>
          <input
            id="home-search-q"
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="جستجوی محصول یا غرفه..."
            className="h-11 w-full min-w-0 bg-transparent text-sm outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-0">
          <label htmlFor="home-search-category" className="sr-only">
            دسته‌بندی
          </label>
          <select
            id="home-search-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className={selectClass}
          >
            <option value="">همه‌ی دسته‌ها</option>
            {categories.map((item) => (
              <option key={item.id} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>

          <label htmlFor="home-search-province" className="sr-only">
            استان
          </label>
          <select
            id="home-search-province"
            value={province}
            onChange={(event) => setProvince(event.target.value)}
            className={selectClass}
          >
            <option value="">همه‌ی استان‌ها</option>
            {provinces.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <Button type="submit" className="col-span-2 sm:col-span-1 sm:mr-1">
            <Search className="h-4 w-4" aria-hidden="true" />
            جستجو
          </Button>
        </div>
      </div>
    </form>
  );
}
