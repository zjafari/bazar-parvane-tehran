"use client";

import Price from "@/components/Price";
import { ButtonLink } from "@/components/ui/Button";
import { useApp } from "@/lib/store";

export default function OrderClient({ code }: { code: string }) {
  const { hydrated, orders } = useApp();

  if (!hydrated) {
    return (
      <p className="mx-auto w-full max-w-md px-4 py-12 text-center text-sm text-gray-500">
        در حال بارگذاری...
      </p>
    );
  }

  const order = orders.find((item) => item.code === code);
  if (!order) {
    return (
      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-4 px-4 py-20 text-center">
        <h1 className="text-xl font-extrabold">سفارش پیدا نشد</h1>
        <ButtonLink href="/" variant="secondary">
          بازگشت به فروشگاه
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md px-4 py-8">
      <div className="flex flex-col gap-5 rounded-2xl bg-bg p-6 text-center shadow-md">
        <h1 className="text-xl font-extrabold">سفارش شما ثبت شد</h1>
        <div className="rounded-xl bg-primary/15 px-3 py-2">
          <span className="text-xs text-gray-600">کد سفارش: </span>
          <span dir="ltr" className="font-bold">
            {order.code}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span>مبلغ سفارش</span>
          <Price value={order.total} />
        </div>
        <div className="rounded-xl border border-gray-200 p-3 text-right text-xs leading-6 text-gray-700">
          <p className="mb-1 font-bold text-ink">آدرس تحویل</p>
          <p>{order.address.receiver}</p>
          <p>
            {order.address.province}، {order.address.city}
          </p>
          <p>{order.address.address}</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <ButtonLink href="/account/orders" className="flex-1">
            سفارش‌های من
          </ButtonLink>
          <ButtonLink href="/" variant="secondary" className="flex-1">
            بازگشت به فروشگاه
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
