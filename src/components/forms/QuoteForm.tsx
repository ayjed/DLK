"use client";

import Link from "next/link";
import { submitQuoteAction } from "@/app/bulk-custom/actions";
import { EnquiryForm, EnquiryField, enquiryInputClass } from "./EnquiryForm";
import { useCart } from "@/lib/cart";
import type { Category } from "@/lib/types";

type QuoteFormProps = {
  categories: Category[];
  initialProductSlug?: string;
  initialProductName?: string;
  fromCart?: boolean;
};
const options = [
  "Logo embroidery",
  "Logo print",
  "Custom colours",
  "Custom sizes",
];

export function QuoteForm({
  categories,
  initialProductSlug,
  initialProductName,
  fromCart = false,
}: QuoteFormProps) {
  const { items } = useCart();
  const selected = fromCart ? items : [];

  return (
    <EnquiryForm action={submitQuoteAction} submitLabel="Submit quote request">
      {(errors) => (
        <>
          {fromCart && (
            <div className="border border-line bg-fog p-5">
              <div className="flex justify-between gap-3">
                <h2 className="font-semibold">Your selected items</h2>
                <Link href="/cart" className="text-sm underline">
                  Edit cart
                </Link>
              </div>
              {selected.length ? (
                <ul className="mt-3 divide-y divide-line text-sm">
                  {selected.map((item) => (
                    <li
                      key={item.slug}
                      className="flex justify-between gap-4 py-2"
                    >
                      <span>{item.name}</span>
                      <span className="shrink-0 font-semibold">
                        × {item.quantity}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-mute">
                  Your cart is empty. You can request a quote by category below.
                </p>
              )}
              {errors.cartItems && (
                <p role="alert" className="mt-2 text-sm text-brand">
                  {errors.cartItems}
                </p>
              )}
            </div>
          )}
          {selected.length > 0 && (
            <input
              type="hidden"
              name="cartItems"
              value={JSON.stringify(
                selected.map(({ slug, quantity }) => ({ slug, quantity }))
              )}
            />
          )}
          <input
            type="hidden"
            name="productSlug"
            value={initialProductSlug ?? ""}
          />
          {initialProductName && (
            <div className="border border-line bg-fog p-4 text-sm">
              Requesting quote for <strong>{initialProductName}</strong>
            </div>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <EnquiryField name="name" label="Full name *" errors={errors}>
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                maxLength={120}
                className={enquiryInputClass}
                aria-invalid={!!errors.name}
              />
            </EnquiryField>
            <EnquiryField
              name="organisation"
              label="Organisation (optional)"
              errors={errors}
            >
              <input
                id="organisation"
                name="organisation"
                autoComplete="organization"
                maxLength={160}
                className={enquiryInputClass}
                aria-invalid={!!errors.organisation}
              />
            </EnquiryField>
            <EnquiryField name="email" label="Email *" errors={errors}>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                className={enquiryInputClass}
                aria-invalid={!!errors.email}
              />
            </EnquiryField>
            <EnquiryField name="phone" label="Phone *" errors={errors}>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                maxLength={32}
                placeholder="+234 …"
                className={enquiryInputClass}
                aria-invalid={!!errors.phone}
              />
            </EnquiryField>
            {!selected.length && !initialProductSlug && (
              <EnquiryField
                name="category"
                label="Product category *"
                errors={errors}
              >
                <select
                  id="category"
                  name="category"
                  required
                  className={enquiryInputClass}
                  aria-invalid={!!errors.category}
                >
                  <option value="">Select a category</option>
                  {categories
                    .filter((c) => c.slug !== "all-products")
                    .map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                </select>
              </EnquiryField>
            )}
            {!selected.length && (
              <EnquiryField name="quantity" label="Quantity *" errors={errors}>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min={1}
                  max={99999}
                  step={1}
                  defaultValue={1}
                  required
                  className={enquiryInputClass}
                  aria-invalid={!!errors.quantity}
                />
              </EnquiryField>
            )}
            <EnquiryField
              name="deliveryState"
              label="Delivery location *"
              errors={errors}
            >
              <input
                id="deliveryState"
                name="deliveryState"
                autoComplete="address-level2"
                maxLength={180}
                placeholder="City, state or country"
                required
                className={enquiryInputClass}
                aria-invalid={!!errors.deliveryState}
              />
            </EnquiryField>
          </div>
          <fieldset>
            <legend className="text-sm font-semibold">Customisation</legend>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {options.map((option) => (
                <label
                  key={option}
                  className="flex min-h-11 items-center gap-3 border border-line p-3 text-sm"
                >
                  <input
                    type="checkbox"
                    name="customisation"
                    value={option}
                    className="accent-ink"
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
          <EnquiryField
            name="message"
            label="Additional requirements (optional)"
            errors={errors}
          >
            <textarea
              id="message"
              name="message"
              rows={5}
              maxLength={800}
              placeholder="Sizes, colours, artwork requirements or delivery deadline"
              className={enquiryInputClass}
              aria-invalid={!!errors.message}
            />
          </EnquiryField>
          {errors.productSlug && (
            <p role="alert" className="text-sm text-brand">
              {errors.productSlug}
            </p>
          )}
        </>
      )}
    </EnquiryForm>
  );
}
