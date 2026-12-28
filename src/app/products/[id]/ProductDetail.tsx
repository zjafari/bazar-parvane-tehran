"use client";

import Link from "next/link";
import { useState } from "react";
import ContactBox from "@/components/ContactBox";
import Price from "@/components/Price";
import ProductImage from "@/components/ProductImage";
import Button, { ButtonLink } from "@/components/ui/Button";
import { getCategory, getSubcategoryTitle } from "@/data/categories";
import { useApp } from "@/lib/store";

export default function ProductDetail({ id }: { id: string }) {
  const { hydrated, allBooths, addToCart, getProduct } = useApp();
  const [notice, setNotice] = useState<string | null>(null);

  if (!hydrated) {
    return (
      <p className="mx-auto w-full max-w-6xl px-4 py-12 text-center text-sm text-gray-500">
        در حال بارگذاری...
      </p>
    );
  }

  const product = getProduct(id);
  if (!product) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-20 text-center">
        <h1 className="text-xl font-extrabold">محصول پیدا نشد</h1>
        <ButtonLink href="/" variant="secondary">
          بازگشت به فروشگاه
        </ButtonLink>
      </div>
    );
  }

  const booth = allBooths.find((item) => item.slug === product.boothSlug);
  const category = getCategory(product.categoryId);
  const subcategoryTitle = getSubcategoryTitle(product.categoryId, product.subcategoryId);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs text-gray-500" aria-label="مسیر صفحه">
        <Link href="/" className="hover:text-ink">
          خانه
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-ink">
          محصولات
        </Link>
        {category ? (
          <>
            <span>/</span>
            <Link href={`/products?category=${category.slug}`} className="hover:text-ink">
              {category.title}
            </Link>
          </>
        ) : null}
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-linear-to-br from-primary/30 via-bg to-accent/40 shadow-md">
          <ProductImage
            src={product.image}
            alt={product.title}
            className="h-full w-full"
            iconClassName="h-16 w-16"
          />
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-2xl font-extrabold leading-9">{product.title}</h1>
            <p className="mt-1 text-xs text-gray-500">
              {[category?.title, subcategoryTitle].filter(Boolean).join(" / ")}
            </p>
          </div>

          <Price value={product.price} />

          {booth ? (
            <Link
              href={`/booth/${booth.slug}`}
              className="w-fit text-sm font-bold text-ink underline decoration-primary decoration-2 underline-offset-4"
            >
              {booth.name}
            </Link>
          ) : null}

          <p className="text-sm leading-7 text-gray-700">{product.description}</p>

          <div className="flex flex-col gap-2">
            <Button
              onClick={() => {
                const result = addToCart(product.id);
                setNotice(
                  result.limitReached
                    ? "حداکثر تعداد هر کالا ۱۰ عدد است"
                    : "به سبد خرید اضافه شد",
                );
              }}
            >
              افزودن به سبد خرید
            </Button>
            {notice ? (
              <p role="status" className="text-sm font-medium text-gray-700">
                {notice}
              </p>
            ) : null}
          </div>

          {booth ? <ContactBox booth={booth} /> : null}
        </div>
      </div>
    </div>
  );
}
