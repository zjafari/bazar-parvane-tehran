import Link from "next/link";
import Price from "@/components/Price";
import ProductImage from "@/components/ProductImage";
import type { Product } from "@/lib/types";

export default function ProductCard({
  product,
  boothName,
}: {
  product: Product;
  boothName?: string;
}) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-bg shadow-md ring-1 ring-black/5 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden bg-linear-to-br from-primary/30 via-bg to-accent/40">
        <ProductImage
          src={product.image}
          alt={product.title}
          className="h-full w-full transition duration-300 group-hover:scale-105"
        />
        {boothName ? (
          <span className="absolute right-2 top-2 max-w-[85%] truncate rounded-full bg-bg/90 px-2.5 py-1 text-[10px] font-bold text-gray-700 shadow-sm backdrop-blur">
            {boothName}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="line-clamp-1 text-sm font-bold leading-6">{product.title}</h3>
        <div className="mt-auto pt-1">
          <Price value={product.price} />
        </div>
      </div>
    </Link>
  );
}
