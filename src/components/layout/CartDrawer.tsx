"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/lib/cart";
import { usePriceVisibility } from "@/lib/auth";
import { formatNgn } from "@/lib/format";

type CartDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, totalCount, updateQuantity, removeItem } = useCart();
  const { canViewPrices } = usePriceVisibility();
  const [proceedClicked, setProceedClicked] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-ink/50"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-line bg-paper"
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-6">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink">
            Cart ({totalCount})
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex h-11 w-11 items-center justify-center text-ink focus-visible:outline-2 focus-visible:outline-brand"
          >
            <Icon icon={X} size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="border border-line bg-fog p-6 text-center">
              <p className="text-sm font-medium text-ink">
                Your cart is empty.
              </p>
              <p className="mt-2 text-xs text-mute">
                Browse our catalogue or request a quote for bulk orders.
              </p>
              <div className="mt-5 flex flex-col gap-2">
                <Button href="/shop" variant="dark" onClick={onClose}>
                  Browse catalogue
                </Button>
                <Button href="/bulk-custom" variant="outline-dark" onClick={onClose}>
                  Request a quote
                </Button>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.slug} className="py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={onClose}
                        className="text-sm font-semibold text-ink hover:underline"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs text-mute">
                        {!canViewPrices
                          ? "Login to see price"
                          : item.priceNgn !== undefined
                            ? formatNgn(item.priceNgn)
                            : "Quote required"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.slug)}
                      aria-label={`Remove ${item.name}`}
                      className="flex h-9 w-9 items-center justify-center text-mute hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
                    >
                      <Icon icon={Trash2} size={16} />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.slug, item.quantity - 1)
                      }
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="flex h-9 w-9 items-center justify-center border border-line text-ink hover:border-ink"
                    >
                      <Icon icon={Minus} size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.slug, item.quantity + 1)
                      }
                      aria-label={`Increase quantity of ${item.name}`}
                      className="flex h-9 w-9 items-center justify-center border border-line text-ink hover:border-ink"
                    >
                      <Icon icon={Plus} size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-line p-6">
            {proceedClicked ? (
              <div className="mb-4 border border-line bg-fog p-3 text-xs text-ink">
                Contact DLK for a quote on your selected items.
              </div>
            ) : null}
            <div className="flex flex-col gap-2">
              {!proceedClicked ? (
                <Button
                  variant="dark"
                  onClick={() => setProceedClicked(true)}
                  className="w-full"
                >
                  Proceed
                </Button>
              ) : (
                <Button
                  href="/bulk-custom"
                  variant="dark"
                  onClick={onClose}
                  className="w-full"
                >
                  Request a quote instead
                </Button>
              )}
              <Button
                href="/cart"
                variant="outline-dark"
                onClick={onClose}
                className="w-full"
              >
                View full cart
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
