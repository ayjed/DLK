"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import {
  submitContactAction,
  type ContactFormState,
} from "@/app/contact/actions";

const INITIAL_STATE: ContactFormState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactAction,
    INITIAL_STATE
  );

  if (state.status === "success") {
    return (
      <div role="status" className="border border-ink bg-fog p-6">
        <h2 className="font-display text-base font-bold uppercase tracking-[0.08em]">
          Message received
        </h2>
        <p className="mt-2 text-sm text-ink">{state.message}</p>
      </div>
    );
  }

  const err = state.fieldErrors ?? {};

  return (
    <form action={formAction} noValidate className="space-y-5">
      {state.status === "error" && state.message ? (
        <p role="alert" className="border border-brand bg-fog px-4 py-3 text-sm text-brand">
          {state.message}
        </p>
      ) : null}

      <div>
        <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
          Name *
        </label>
        <input
          id="c-name"
          name="name"
          type="text"
          required
          className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
        />
        {err.name ? <p className="mt-1 text-xs text-brand">{err.name}</p> : null}
      </div>

      <div>
        <label htmlFor="c-email" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
          Email *
        </label>
        <input
          id="c-email"
          name="email"
          type="email"
          required
          className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
        />
        {err.email ? <p className="mt-1 text-xs text-brand">{err.email}</p> : null}
      </div>

      <div>
        <label htmlFor="c-subject" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
          Subject *
        </label>
        <input
          id="c-subject"
          name="subject"
          type="text"
          required
          className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
        />
        {err.subject ? (
          <p className="mt-1 text-xs text-brand">{err.subject}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="c-message" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
          Message *
        </label>
        <textarea
          id="c-message"
          name="message"
          rows={5}
          required
          className="mt-2 w-full rounded-[2px] border border-line bg-paper p-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
        />
        {err.message ? (
          <p className="mt-1 text-xs text-brand">{err.message}</p>
        ) : null}
      </div>

      <Button type="submit" variant="dark" disabled={isPending}>
        {isPending ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
