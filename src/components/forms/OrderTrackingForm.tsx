"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function OrderTrackingForm() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!orderId.trim()) {
      setError("Enter your order or quote reference number.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Enter the billing email address used for the order.");
      return;
    }
    setError(null);
    setSubmittedOrder(orderId.trim());
  }

  return (
    <div className="max-w-md space-y-6">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {error ? (
          <p role="alert" className="border border-brand bg-fog px-3 py-2 text-xs text-brand">
            {error}
          </p>
        ) : null}

        <div>
          <label htmlFor="ot-id" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
            Order / quote ID *
          </label>
          <input
            id="ot-id"
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="e.g. DLK-1042"
            className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
          />
        </div>

        <div>
          <label htmlFor="ot-email" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
            Billing email *
          </label>
          <input
            id="ot-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
          />
        </div>

        <Button type="submit" variant="dark">
          Track order
        </Button>
      </form>

      {submittedOrder ? (
        <div role="status" className="border border-line bg-fog p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
            Tracking status (stub)
          </p>
          <p className="mt-2 text-sm text-ink">
            Live order tracking is not yet connected. To check the status of
            reference <span className="font-semibold">{submittedOrder}</span>,
            call our Lugbe factory team on{" "}
            <a href="tel:+2347039863757" className="underline">
              +234 703 986 3757
            </a>
            .
          </p>
        </div>
      ) : null}
    </div>
  );
}
