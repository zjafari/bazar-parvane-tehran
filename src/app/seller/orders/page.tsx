"use client";

import Price from "@/components/Price";
import { formatDate, formatNumber } from "@/lib/format";
import { useApp } from "@/lib/store";

export default function SellerOrdersPage() {
  const { booth, products, orders } = useApp();

  if (!booth) return null;

  const myProducts = products.filter((product) => product.boothSlug === booth.slug);
  const myOrders = orders
    .filter((order) => order.items.some((item) => myProducts.some((p) => p.id === item.productId)))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-extrabold sm:text-2xl">سفارش‌های غرفه</h1>

      {myOrders.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-gray-300 px-4 py-12 text-center text-sm text-gray-600">
          هنوز سفارشی ندارید.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {myOrders.map((order) => {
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
                  {order.items
                    .filter((item) => myProducts.some((p) => p.id === item.productId))
                    .map((item) => {
                      const product = myProducts.find((p) => p.id === item.productId);
                      if (!product) return null;
                      return (
                        <li key={item.productId} className="flex items-center justify-between gap-2">
                          <span className="min-w-0 truncate">
                            {product.title} × {formatNumber(item.qty)}
                          </span>
                          <Price value={product.price * item.qty} />
                        </li>
                      );
                    })}
                </ul>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
