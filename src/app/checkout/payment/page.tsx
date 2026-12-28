"use client";
/* eslint-disable react-hooks/set-state-in-effect -- خواندن آدرس از sessionStorage فقط در اثر (effect) ممکن است */

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Price from "@/components/Price";
import Button from "@/components/ui/Button";
import { cartTotal } from "@/lib/cart";
import { useApp } from "@/lib/store";
import type { OrderAddress } from "@/lib/types";

export default function PaymentPage() {
  const router = useRouter();
  const { hydrated, session, cart, products, placeOrder } = useApp();
  const [address, setAddress] = useState<OrderAddress | null>(null);
  const [addressChecked, setAddressChecked] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [placed, setPlaced] = useState(false);
  const processingRef = useRef(false);

  useEffect(() => {
    if (!hydrated) return;
    if (!session) {
      router.replace("/login?next=/checkout/payment");
      return;
    }
    try {
      const raw = sessionStorage.getItem("bp:checkout-address");
      setAddress(raw ? (JSON.parse(raw) as OrderAddress) : null);
    } catch {
      setAddress(null);
    }
    setAddressChecked(true);
  }, [hydrated, session, router]);

  useEffect(() => {
    if (!hydrated || !addressChecked || !session || placed) return;
    if (cart.length === 0) router.replace("/cart");
    else if (!address) router.replace("/checkout");
  }, [hydrated, addressChecked, session, placed, cart.length, address, router]);

  if (
    !hydrated ||
    !addressChecked ||
    !session ||
    !address ||
    (!placed && cart.length === 0)
  ) {
    return (
      <p className="mx-auto w-full max-w-md px-4 py-12 text-center text-sm text-gray-500">
        در حال بارگذاری...
      </p>
    );
  }

  const total = cartTotal(cart, products);

  return (
    <div className="mx-auto w-full max-w-md px-4 py-8">
      <h1 className="mb-6 text-xl font-extrabold sm:text-2xl">پرداخت</h1>
      <div className="flex flex-col gap-4 rounded-2xl bg-bg p-6 shadow-md">
        <div className="flex items-center justify-between">
          <span className="text-sm">مبلغ قابل پرداخت</span>
          <Price value={total} />
        </div>
        <label className="flex items-center gap-2 rounded-xl border border-gray-200 p-3 text-sm">
          <input type="radio" name="gateway" checked readOnly />
          پرداخت آنلاین (نمایشی)
        </label>
        <p className="text-xs leading-5 text-gray-500">
          این پرداخت نمایشی است و هیچ مبلغی از حساب شما کسر نمی‌شود.
        </p>
        <Button
          size="lg"
          className="w-full"
          disabled={processing}
          onClick={() => {
            if (processingRef.current) return;
            processingRef.current = true;
            setProcessing(true);
            setPlaced(true);
            const order = placeOrder(address);
            if (!order) {
              processingRef.current = false;
              setProcessing(false);
              setPlaced(false);
              return;
            }
            router.push(`/order/${order.code}`);
          }}
        >
          پرداخت
        </Button>
      </div>
    </div>
  );
}
