"use client";

import { useCart } from "@/lib/cart";
import Link from "next/link";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import type { Product } from "@/lib/types";

type ProductCardProps = {
  product: Product;
  categoryLabel?: string;
  showPrice?: boolean;
};

export function ProductCard({
  product,
  categoryLabel,
  showPrice = true,
}: ProductCardProps) {
  const { items, addItem } = useCart();
  const quantity =
    items.find((item) => item.slug === product.slug)?.quantity ?? 0;
  const tag =
    categoryLabel ??
    product.categorySlugs[0]?.replaceAll("-", " ") ??
    "Product";

  return (
    <article className="group relative flex flex-col">
      <Link
        href={`/product/${product.slug}`}
        className="block focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
      >
        <div className="aspect-square w-full border border-line bg-fog p-4 transition-colors duration-150 group-hover:border-ink">
          <ImagePlaceholder
            slot={`products/${product.slug}-1`}
            width={1000}
            height={1000}
            src={product.images[0]}
            label={product.name}
            sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="border-0"
          />
        </div>
        <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.1em] text-mute md:text-[11px]">
          {tag}
        </p>
        <h3 className="mt-1 text-[14px] font-semibold leading-snug text-ink group-hover:underline md:text-[15px]">
          {product.name}
        </h3>
      </Link>

      {showPrice && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => addItem(product)}
            className="min-h-11 border border-ink px-3 text-xs font-semibold hover:bg-ink hover:text-paper"
            aria-label={`Add ${product.name} to cart`}
          >
            Add to cart
          </button>
          <Link
            href={`/bulk-custom?product=${product.slug}`}
            className="mt-1.5 self-start text-xs text-mute underline underline-offset-4 hover:text-ink"
          >
            Request a quote
          </Link>
          <span className="basis-full text-xs text-mute" aria-live="polite">
            {quantity > 0 ? `${quantity} in cart` : "Price on request"}
          </span>
        </div>
      )}
    </article>
  );
}
