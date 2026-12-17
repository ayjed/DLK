"use client";

import Link from "next/link";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { usePriceVisibility } from "@/lib/auth";
import { formatNgn } from "@/lib/format";
import type { Product } from "@/lib/types";

type ProductCardProps = {
  product: Product;
  categoryLabel?: string;
};

export function ProductCard({ product, categoryLabel }: ProductCardProps) {
  const { canViewPrices } = usePriceVisibility();
  const tag =
    categoryLabel ?? product.categorySlugs[0]?.replaceAll("-", " ") ?? "Product";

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

      <div className="mt-1.5 text-xs">
        {!canViewPrices ? (
          <Link
            href="/my-account"
            className="text-mute underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
          >
            Login to see price
          </Link>
        ) : product.priceNgn !== undefined ? (
          <span className="font-semibold text-ink">
            {formatNgn(product.priceNgn)}
          </span>
        ) : (
          <Link
            href={`/bulk-custom?product=${product.slug}`}
            className="text-mute underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
          >
            Request a quote
          </Link>
        )}
      </div>
    </article>
  );
}
