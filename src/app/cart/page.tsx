"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Price from "@/components/Price";
import ProductImage from "@/components/ProductImage";
import QuantityStepper from "@/components/QuantityStepper";
import Button, { ButtonLink } from "@/components/ui/Button";
import { cartTotal } from "@/lib/cart";
import { useApp } from "@/lib/store";
import type { CartItem, Product } from "@/lib/types";

export default function CartPage() {
  const router = useRouter();
  const { hydrated, cart, products, allBooths, session, addToCart, updateQty, removeFromCart } =
    useApp();
  const [limitNotice, setLimitNotice] = useState<string | null>(null);

  if (!hydrated) {
    return (
      <p className="mx-auto w-full max-w-4xl px-4 py-12 text-center text-sm text-gray-500">
        در حال بارگذاری...
      </p>
    );
  }

  const lines: { item: CartItem; product: Product }[] = [];
  for (const item of cart) {
    const product = products.find((p) => p.id === item.productId);
    if (product) lines.push({ item, product });
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-4 px-4 py-16 text-center">
        <h1 className="text-xl font-extrabold">سبد خرید</h1>
        <p className="text-sm text-gray-600">سبد خرید شما خالی است</p>
        <ButtonLink href="/products" variant="secondary">
          مشاهده‌ی محصولات
        </ButtonLink>
      </div>
    );
  }

  const total = cartTotal(cart, products);

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-xl font-extrabold sm:text-2xl">سبد خرید</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="flex flex-col gap-3">
          {limitNotice ? (
            <p role="status" className="rounded-xl bg-primary/20 px-3 py-2 text-sm font-medium">
              {limitNotice}
            </p>
          ) : null}
          {lines.map(({ item, product }) => {
            const boothName = allBooths.find((b) => b.slug === product.boothSlug)?.name;
            return (
              <div
                key={item.productId}
                className="flex flex-wrap items-center gap-3 rounded-2xl bg-bg p-4 shadow-md"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                  <ProductImage
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full"
                    iconClassName="h-6 w-6"
                  />
                </div>
                <div className="min-w-0 flex-1 basis-32">
                  <Link
                    href={`/products/${product.id}`}
                    className="line-clamp-1 text-sm font-bold hover:underline"
                  >
                    {product.title}
                  </Link>
                  {boothName ? <p className="text-xs text-gray-500">{boothName}</p> : null}
                  <div className="mt-1 text-xs">
                    <Price value={product.price} />
                  </div>
                </div>
                <QuantityStepper
                  qty={item.qty}
                  onIncrease={() => {
                    const result = addToCart(product.id);
                    setLimitNotice(result.limitReached ? "حداکثر تعداد هر کالا ۱۰ عدد است" : null);
                  }}
                  onDecrease={() => {
                    updateQty(product.id, item.qty - 1);
                    setLimitNotice(null);
                  }}
                />
                <div className="flex flex-col items-end gap-2">
                  <Price value={product.price * item.qty} />
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      removeFromCart(product.id);
                      setLimitNotice(null);
                    }}
                  >
                    حذف
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="h-fit rounded-2xl bg-bg p-5 shadow-md">
          <div className="flex items-center justify-between text-sm">
            <span>جمع کل سفارش</span>
            <Price value={total} />
          </div>
          <Button
            className="mt-4 w-full"
            onClick={() => router.push(session ? "/checkout" : "/login?next=/checkout")}
          >
            ادامه‌ی خرید
          </Button>
        </aside>
      </div>
    </div>
  );
}
