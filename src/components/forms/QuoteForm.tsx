"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import {
  submitQuoteAction,
  type QuoteFormState,
} from "@/app/bulk-custom/actions";
import type { Category } from "@/lib/types";

type QuoteFormProps = {
  categories: Category[];
  initialProductSlug?: string;
  initialProductName?: string;
};

const CUSTOMISATION_OPTIONS = [
  "Logo embroidery",
  "Logo print",
  "Custom colours",
  "Custom sizes",
];

const INITIAL_STATE: QuoteFormState = { status: "idle" };

export function QuoteForm({
  categories,
  initialProductSlug,
  initialProductName,
}: QuoteFormProps) {
  const [state, formAction, isPending] = useActionState(
    submitQuoteAction,
    INITIAL_STATE
  );

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="border border-ink bg-fog p-8"
      >
        <h2 className="font-display text-lg font-bold uppercase tracking-[0.08em] text-ink">
          Request received
        </h2>
        <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-ink">
          {state.message}
        </p>
        <div className="mt-6">
          <Button href="/shop" variant="dark">
            Browse catalogue
          </Button>
        </div>
      </div>
    );
  }

  const err = state.fieldErrors ?? {};

  return (
    <form action={formAction} noValidate className="space-y-6">
      <input
        type="hidden"
        name="productSlug"
        value={initialProductSlug ?? ""}
      />

      {initialProductName ? (
        <div className="border border-line bg-fog px-4 py-3 text-sm text-ink">
          Requesting quote for:{" "}
          <span className="font-semibold">{initialProductName}</span>
        </div>
      ) : null}

      {state.status === "error" && state.message ? (
        <p role="alert" className="border border-brand bg-fog px-4 py-3 text-sm text-brand">
          {state.message}
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="q-name" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
            Full name *
          </label>
          <input
            id="q-name"
            name="name"
            type="text"
            required
            className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
          />
          {err.name ? <p className="mt-1 text-xs text-brand">{err.name}</p> : null}
        </div>

        <div>
          <label htmlFor="q-org" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
            Organisation *
          </label>
          <input
            id="q-org"
            name="organisation"
            type="text"
            required
            className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
          />
          {err.organisation ? (
            <p className="mt-1 text-xs text-brand">{err.organisation}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="q-email" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
            Email *
          </label>
          <input
            id="q-email"
            name="email"
            type="email"
            required
            className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
          />
          {err.email ? <p className="mt-1 text-xs text-brand">{err.email}</p> : null}
        </div>

        <div>
          <label htmlFor="q-phone" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
            Phone *
          </label>
          <input
            id="q-phone"
            name="phone"
            type="tel"
            defaultValue="+234 "
            required
            className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
          />
          {err.phone ? <p className="mt-1 text-xs text-brand">{err.phone}</p> : null}
        </div>

        <div>
          <label htmlFor="q-category" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
            Product category *
          </label>
          <select
            id="q-category"
            name="category"
            required
            className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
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
          {err.category ? (
            <p className="mt-1 text-xs text-brand">{err.category}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="q-quantity" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
            Estimated quantity *
          </label>
          <input
            id="q-quantity"
            name="quantity"
            type="number"
            min={1}
            defaultValue={50}
            required
            className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
          />
          {err.quantity ? (
            <p className="mt-1 text-xs text-brand">{err.quantity}</p>
          ) : null}
        </div>
      </div>

      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-[0.1em] text-ink">
          Customisation
        </legend>
        <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {CUSTOMISATION_OPTIONS.map((opt) => (
            <label
              key={opt}
              className="flex h-11 items-center gap-3 border border-line bg-fog px-3 text-sm text-ink"
            >
              <input
                type="checkbox"
                name="customisation"
                value={opt}
                className="h-4 w-4 accent-ink"
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="q-state" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
            Delivery state *
          </label>
          <input
            id="q-state"
            name="deliveryState"
            type="text"
            placeholder="e.g. FCT Abuja"
            required
            className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
          />
          {err.deliveryState ? (
            <p className="mt-1 text-xs text-brand">{err.deliveryState}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="q-logo" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
            Logo file (optional)
          </label>
          <input
            id="q-logo"
            name="logo"
            type="file"
            accept="image/*,.pdf,.svg"
            className="mt-2 block w-full border border-line bg-paper px-3 py-2 text-xs text-mute file:mr-3 file:border-0 file:bg-ink file:px-3 file:py-1.5 file:text-xs file:font-semibold file:uppercase file:text-paper"
          />
        </div>
      </div>

      <div>
        <label htmlFor="q-message" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
          Requirements &amp; notes
        </label>
        <textarea
          id="q-message"
          name="message"
          rows={4}
          placeholder="Sizes, fabric weights, colours, or delivery timeline..."
          className="mt-2 w-full rounded-[2px] border border-line bg-paper p-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
        />
      </div>

      <Button type="submit" variant="dark" disabled={isPending}>
        {isPending ? "Sending..." : "Request a quote"}
      </Button>
    </form>
  );
}
