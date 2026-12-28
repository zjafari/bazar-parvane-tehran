"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import Button, { ButtonLink } from "@/components/ui/Button";
import Price from "@/components/Price";
import { getCategory } from "@/data/categories";
import { formatNumber } from "@/lib/format";
import { useApp } from "@/lib/store";

export default function SellerDashboardPage() {
  const { booth, products, orders, deleteProduct } = useApp();
  const [toDelete, setToDelete] = useState<string | null>(null);

  if (!booth) return null;

  const myProducts = products.filter((product) => product.boothSlug === booth.slug);
  const myOrders = orders.filter((order) =>
    order.items.some((item) => myProducts.some((product) => product.id === item.productId)),
  );
  const pendingOrders = myOrders.filter((order) => order.status === "pending");
  const totalSales = myOrders.reduce(
    (sum, order) =>
      sum +
      order.items.reduce((orderSum, item) => {
        const product = myProducts.find((p) => p.id === item.productId);
        return product ? orderSum + product.price * item.qty : orderSum;
      }, 0),
    0,
  );
  const deleting = toDelete ? myProducts.find((product) => product.id === toDelete) : undefined;

  const stats = [
    { label: "تعداد محصولات", value: formatNumber(myProducts.length) },
    { label: "سفارش‌های در انتظار", value: formatNumber(pendingOrders.length) },
    { label: "فروش کل", value: <Price value={totalSales} /> },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold sm:text-2xl">داشبورد فروشنده</h1>
          <p className="mt-1 text-sm text-gray-600">غرفه‌ی «{booth.name}»</p>
        </div>
        <ButtonLink href="/seller/products/new">افزودن محصول</ButtonLink>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl bg-bg p-5 shadow-md">
            <p className="text-xs text-gray-500">{stat.label}</p>
            <p className="mt-2 text-lg font-extrabold">{stat.value}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl bg-bg p-5 shadow-md">
        <h2 className="mb-4 text-base font-bold">محصولات من</h2>
        {myProducts.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <p className="text-sm text-gray-600">هنوز محصولی ثبت نکرده‌اید.</p>
            <ButtonLink href="/seller/products/new" variant="secondary">
              افزودن محصول
            </ButtonLink>
          </div>
        ) : (
          <ul className="flex flex-col divide-y divide-gray-100">
            {myProducts.map((product) => (
              <li key={product.id} className="flex flex-wrap items-center gap-3 py-3">
                <div className="min-w-0 flex-1 basis-40">
                  <p className="truncate text-sm font-bold">{product.title}</p>
                  <p className="text-xs text-gray-500">
                    {getCategory(product.categoryId)?.title ?? ""}
                  </p>
                </div>
                <Price value={product.price} />
                <div className="flex items-center gap-2">
                  <ButtonLink
                    href={`/seller/products/${product.id}/edit`}
                    size="sm"
                    variant="secondary"
                  >
                    ویرایش
                  </ButtonLink>
                  <Button size="sm" onClick={() => setToDelete(product.id)}>
                    حذف
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Modal
        open={toDelete !== null}
        title="محصول حذف شود؟"
        onClose={() => setToDelete(null)}
        footer={
          <>
            <Button onClick={() => setToDelete(null)}>انصراف</Button>
            <Button
              variant="secondary"
              onClick={() => {
                if (toDelete) deleteProduct(toDelete);
                setToDelete(null);
              }}
            >
              بله، حذف شود
            </Button>
          </>
        }
      >
        {deleting ? <>محصول «{deleting.title}» از همه‌ی فهرست‌ها حذف می‌شود.</> : null}
      </Modal>
    </div>
  );
}
