"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { useCart } from "@/lib/cart";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <main>
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Cart" }]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            Cart
          </h1>

          {items.length === 0 ? (
            <div className="mt-8 max-w-xl border border-line bg-fog p-8">
              <p className="font-display text-sm font-bold uppercase tracking-[0.12em]">
                Your cart is empty
              </p>
              <p className="mt-2 text-sm text-mute">
                Browse our catalogue or send us your bulk quantities for a
                quote.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/shop" variant="dark">
                  Browse catalogue
                </Button>
                <Button href="/bulk-custom" variant="outline-dark">
                  Request a quote
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <ul className="divide-y divide-line border-y border-line">
                  {items.map((item) => (
                    <li
                      key={item.slug}
                      className="flex flex-wrap items-center justify-between gap-4 py-5"
                    >
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          className="text-base font-semibold text-ink hover:underline"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-xs text-mute">
                          Price on request
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.slug, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-10 w-10 items-center justify-center border border-line hover:border-ink"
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
                          className="flex h-10 w-10 items-center justify-center border border-line hover:border-ink"
                        >
                          <Icon icon={Plus} size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.slug)}
                          aria-label={`Remove ${item.name}`}
                          className="flex h-10 w-10 items-center justify-center text-mute hover:text-brand"
                        >
                          <Icon icon={Trash2} size={16} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-semibold uppercase tracking-[0.12em] text-mute underline underline-offset-4 hover:text-ink"
                  >
                    Clear cart
                  </button>
                </div>
              </div>

              <div className="border border-line bg-fog p-6">
                <h2 className="font-display text-sm font-bold uppercase tracking-[0.12em]">
                  Order summary
                </h2>
                <p className="mt-2 text-sm text-mute">
                  {items.reduce((sum, i) => sum + i.quantity, 0)} item(s) in
                  cart.
                </p>

                <p className="mt-4 text-sm text-mute">
                  DLK will confirm pricing, availability and delivery.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Button
                    href="/bulk-custom?cart=1"
                    variant="dark"
                    className="w-full"
                  >
                    Request a quote
                  </Button>
                  <Button
                    href="/shop"
                    variant="outline-dark"
                    className="w-full"
                  >
                    Continue browsing
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Container>
      </Section>
    </main>
  );
}
