"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/types";

export function ProductPriceAction({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <div className="mt-6 border-y border-line py-5">
      <p className="text-sm text-ink">Contact DLK for pricing and availability.</p>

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
