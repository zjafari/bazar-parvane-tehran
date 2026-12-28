"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Price from "@/components/Price";
import Button from "@/components/ui/Button";
import { formatDate, formatNumber } from "@/lib/format";
import { useApp } from "@/lib/store";

export default function AccountOrdersPage() {
  const router = useRouter();
  const { hydrated, session, orders, products, confirmOrder } = useApp();

  useEffect(() => {
    if (!hydrated) return;
    if (!session) router.replace("/login?next=/account/orders");
  }, [hydrated, session, router]);

  if (!hydrated || !session) {
    return (
      <p className="mx-auto w-full max-w-4xl px-4 py-12 text-center text-sm text-gray-500">
        در حال بارگذاری...
      </p>
    );
  }

  const sorted = [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-xl font-extrabold sm:text-2xl">سفارش‌های من</h1>

      {sorted.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-gray-300 px-4 py-12 text-center text-sm text-gray-600">
          هنوز سفارشی ندارید.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {sorted.map((order) => {
            const statusLabel = order.status === "confirmed" ? "تأییدشده" : "در انتظار تأیید شما";
            return (
              <article key={order.code} className="rounded-2xl bg-bg p-5 shadow-md">
                <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span dir="ltr" className="text-sm font-bold">
                      {order.code}
                    </span>
                    <span className="text-xs text-gray-500">{formatDate(order.createdAt)}</span>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      order.status === "confirmed" ? "bg-accent/30" : "bg-primary/25"
                    }`}
                  >
                    {statusLabel}
                  </span>
                </header>

                <ul className="flex flex-col gap-1.5 text-sm">
                  {order.items.map((item) => {
                    const product = products.find((p) => p.id === item.productId);
                    return (
                      <li key={item.productId} className="flex items-center justify-between gap-2">
                        <span className="min-w-0 truncate">
                          {product ? product.title : "محصول حذف‌شده"} × {formatNumber(item.qty)}
                        </span>
                        {product ? <Price value={product.price * item.qty} /> : null}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-3">
                  <span className="text-sm">
                    جمع کل: <Price value={order.total} />
                  </span>
                  {order.status === "pending" ? (
                    <Button size="sm" onClick={() => confirmOrder(order.code)}>
                      تأیید دریافت
                    </Button>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
