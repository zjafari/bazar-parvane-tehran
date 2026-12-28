"use client";

import { useRouter } from "next/navigation";
import ProductForm from "@/components/ProductForm";
import { useApp } from "@/lib/store";

export default function NewProductPage() {
  const router = useRouter();
  const { booth, addProduct } = useApp();

  if (!booth) return null;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-extrabold sm:text-2xl">افزودن محصول</h1>
      <div className="rounded-2xl bg-bg p-5 shadow-md">
        <ProductForm
          boothSlug={booth.slug}
          onSubmit={(product) => {
            addProduct(product);
            router.push("/seller");
          }}
        />
      </div>
    </div>
  );
}
