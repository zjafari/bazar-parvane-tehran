"use client";

import { MapPin, Store } from "lucide-react";
import ContactBox from "@/components/ContactBox";
import ProductCard from "@/components/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { useApp } from "@/lib/store";

export default function BoothClient({ slug }: { slug: string }) {
  const { hydrated, products, getBooth } = useApp();

  if (!hydrated) {
    return (
      <p className="mx-auto w-full max-w-6xl px-4 py-12 text-center text-sm text-gray-500">
        در حال بارگذاری...
      </p>
    );
  }

  const booth = getBooth(slug);
  if (!booth) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-20 text-center">
        <h1 className="text-xl font-extrabold">غرفه پیدا نشد</h1>
        <ButtonLink href="/" variant="secondary">
          بازگشت به فروشگاه
        </ButtonLink>
      </div>
    );
  }

  const items = products.filter((product) => product.boothSlug === booth.slug);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <section className="mb-8 rounded-3xl bg-primary/15 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/40">
              <Store className="h-7 w-7 text-ink" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-xl font-extrabold sm:text-2xl">{booth.name}</h1>
              <p className="mt-1 flex items-center gap-1 text-sm text-gray-600">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {booth.province}، {booth.city}
              </p>
            </div>
          </div>
          <ContactBox booth={booth} />
        </div>
      </section>

      <h2 className="mb-5 text-lg font-extrabold">محصولات این غرفه</h2>
      {items.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-gray-300 px-4 py-10 text-center text-sm text-gray-600">
          هنوز محصولی در این غرفه ثبت نشده است.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} boothName={booth.name} />
          ))}
        </div>
      )}
    </div>
  );
}
