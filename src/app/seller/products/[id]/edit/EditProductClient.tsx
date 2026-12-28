"use client";

import { useRouter } from "next/navigation";
import ProductForm from "@/components/ProductForm";
import { ButtonLink } from "@/components/ui/Button";
import { useApp } from "@/lib/store";

export default function EditProductClient({ id }: { id: string }) {
  const router = useRouter();
  const { booth, products, updateProduct } = useApp();

  if (!booth) return null;

  const product = products.find((item) => item.id === id && item.boothSlug === booth.slug);

  if (!product) {
    return (
      <div className="flex flex-col items-start gap-4">
        <h1 className="text-xl font-extrabold">محصول پیدا نشد</h1>
        <ButtonLink href="/seller" variant="secondary">
          بازگشت به پنل فروشنده
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-extrabold sm:text-2xl">ویرایش محصول</h1>
      <div className="rounded-2xl bg-bg p-5 shadow-md">
        <ProductForm
          initial={product}
          boothSlug={booth.slug}
          onSubmit={(next) => {
            updateProduct(next);
            router.push("/seller");
          }}
        />
      </div>
    </div>
  );
}
