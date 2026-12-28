"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Price from "@/components/Price";
import Button from "@/components/ui/Button";
import Input, { Select, Textarea } from "@/components/ui/Input";
import { provinces } from "@/data/provinces";
import { cartTotal } from "@/lib/cart";
import { useApp } from "@/lib/store";
import type { OrderAddress } from "@/lib/types";
import { validateAddressForm } from "@/lib/validation";

const EMPTY_ADDRESS: OrderAddress = {
  receiver: "",
  phone: "",
  province: "",
  city: "",
  address: "",
  postalCode: "",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { hydrated, session, cart, products } = useApp();
  const [address, setAddress] = useState<OrderAddress>(EMPTY_ADDRESS);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!hydrated) return;
    if (!session) {
      router.replace("/login?next=/checkout");
      return;
    }
    if (cart.length === 0) router.replace("/cart");
  }, [hydrated, session, cart.length, router]);

  if (!hydrated || !session) {
    return (
      <p className="mx-auto w-full max-w-4xl px-4 py-12 text-center text-sm text-gray-500">
        در حال بارگذاری...
      </p>
    );
  }

  const errors = validateAddressForm(address);
  const hasErrors = Object.keys(errors).length > 0;
  const total = cartTotal(cart, products);

  const showError = (field: keyof OrderAddress) => {
    const value = address[field];
    const visible = touched[field] || value.trim().length > 0;
    return visible ? errors[field] : undefined;
  };

  const markTouched = (field: keyof OrderAddress) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const lines = cart
    .map((item) => ({ item, product: products.find((p) => p.id === item.productId) }))
    .filter((line) => Boolean(line.product));

  if (cart.length === 0) {
    return (
      <p className="mx-auto w-full max-w-4xl px-4 py-12 text-center text-sm text-gray-500">
        در حال بارگذاری...
      </p>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-xl font-extrabold sm:text-2xl">تسویه‌ی سفارش</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <form
          className="flex flex-col gap-4 rounded-2xl bg-bg p-5 shadow-md"
          onSubmit={(event) => {
            event.preventDefault();
            if (hasErrors) return;
            try {
              sessionStorage.setItem("bp:checkout-address", JSON.stringify(address));
            } catch {
              // اگر حافظه‌ی نشست در دسترس نبود، مرحله‌ی پرداخت به تسویه برمی‌گردد.
            }
            router.push("/checkout/payment");
          }}
        >
          <h2 className="text-base font-bold">آدرس دریافت</h2>
          <Input
            label="نام گیرنده"
            name="receiver"
            value={address.receiver}
            onChange={(event) => setAddress({ ...address, receiver: event.target.value })}
            onBlur={() => markTouched("receiver")}
            error={showError("receiver")}
          />
          <Input
            label="شماره‌ی همراه"
            name="phone"
            dir="ltr"
            inputMode="tel"
            value={address.phone}
            onChange={(event) => setAddress({ ...address, phone: event.target.value })}
            onBlur={() => markTouched("phone")}
            error={showError("phone")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="استان"
              name="province"
              placeholder="انتخاب استان"
              options={provinces.map((province) => ({ value: province, label: province }))}
              value={address.province}
              onChange={(event) => setAddress({ ...address, province: event.target.value })}
              onBlur={() => markTouched("province")}
              error={showError("province")}
            />
            <Input
              label="شهر"
              name="city"
              value={address.city}
              onChange={(event) => setAddress({ ...address, city: event.target.value })}
              onBlur={() => markTouched("city")}
              error={showError("city")}
            />
          </div>
          <Textarea
            label="آدرس"
            name="address"
            value={address.address}
            onChange={(event) => setAddress({ ...address, address: event.target.value })}
            onBlur={() => markTouched("address")}
            error={showError("address")}
          />
          <Input
            label="کد پستی"
            name="postalCode"
            dir="ltr"
            inputMode="numeric"
            maxLength={10}
            value={address.postalCode}
            onChange={(event) => setAddress({ ...address, postalCode: event.target.value })}
            onBlur={() => markTouched("postalCode")}
            error={showError("postalCode")}
          />
          <Button type="submit" className="w-full" disabled={hasErrors}>
            ادامه به پرداخت
          </Button>
        </form>

        <aside className="h-fit rounded-2xl bg-bg p-5 shadow-md">
          <h2 className="mb-3 text-base font-bold">خلاصه‌ی سفارش</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {lines.map(({ item, product }) =>
              product ? (
                <li key={item.productId} className="flex items-center justify-between gap-2">
                  <span className="min-w-0 truncate">
                    {product.title} × {item.qty.toLocaleString("fa-IR")}
                  </span>
                  <Price value={product.price * item.qty} />
                </li>
              ) : null,
            )}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-sm">
            <span>جمع کل</span>
            <Price value={total} />
          </div>
        </aside>
      </div>
    </div>
  );
}
