"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { usePriceVisibility } from "@/lib/auth";
import { useCart } from "@/lib/cart";
import { formatNgn } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductPriceAction({ product }: { product: Product }) {
  const { canViewPrices } = usePriceVisibility();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <div className="mt-6 border-y border-line py-5">
      {!canViewPrices ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
              Pricing
            </p>
            <p className="mt-1 text-sm text-ink">
              Prices are visible to signed-in buyers.
            </p>
          </div>
          <TextLink
            href="/my-account"
            className="text-xs font-semibold uppercase tracking-[0.12em]"
          >
            Login to see price
          </TextLink>
        </div>
      ) : product.priceNgn !== undefined ? (
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
            Unit price
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">
            {formatNgn(product.priceNgn)}
          </p>
        </div>
      ) : (
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
            Pricing
          </p>
          <p className="mt-1 text-sm text-ink">
            Pricing depends on quantity and customisation.
          </p>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        <Button href={`/bulk-custom?product=${product.slug}`} variant="dark">
          Request a quote
        </Button>
        <Button
          type="button"
          variant="outline-dark"
          onClick={() => {
            addItem(product, 1);
            setAdded(true);
          }}
        >
          {added ? "Added to cart" : "Add to cart"}
        </Button>
        <Button href="/contact" variant="outline-dark">
          Contact our team
        </Button>
      </div>
    </div>
  );
}
