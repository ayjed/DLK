"use client";

import { useState, useTransition, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { EnquiryState } from "@/lib/enquiry";

export const enquiryInputClass =
  "mt-2 min-h-11 w-full rounded-sm border border-line bg-paper px-3 py-2.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand";

export function EnquiryField({
  name,
  label,
  errors,
  children,
}: {
  name: string;
  label: string;
  errors: Record<string, string>;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold">
        {label}
      </label>
      {children}
      {errors[name] && (
        <p
          id={`${name}-error`}
          className="mt-1 text-xs text-brand"
          role="alert"
        >
          {errors[name]}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm({
  action,
  children,
  submitLabel,
}: {
  action: (previous: EnquiryState, data: FormData) => Promise<EnquiryState>;
  children: (errors: Record<string, string>) => ReactNode;
  submitLabel: string;
}) {
  const [state, setState] = useState<EnquiryState>({ status: "idle" });
  const [pending, startTransition] = useTransition();
  const [copied, setCopied] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const button = (event.nativeEvent as SubmitEvent).submitter;
    const data = new FormData(event.currentTarget, button);
    setCopied(false);
    startTransition(async () => {
      try {
        setState(await action(state, data));
      } catch {
        setState({
          status: "error",
          message:
            "Unable to prepare your enquiry. Please retry or contact DLK by phone.",
        });
      }
    });
  }

  if (state.status === "success") {
    return (
      <div role="status" className="border border-line bg-fog p-6">
        <h2 className="font-display text-xl font-bold">Enquiry submitted</h2>
        <p className="mt-3 text-sm">{state.message}</p>
        <Button href="/shop" className="mt-5">
          Browse catalogue
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="absolute -left-[10000px]" aria-hidden="true">
        <label>
          Leave blank
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state.status === "error" && (
        <p
          role="alert"
          className="border border-brand bg-fog p-3 text-sm text-brand"
        >
          {state.message}
        </p>
      )}
      {children(state.fieldErrors ?? {})}
      <p className="text-xs leading-relaxed text-mute">
        DLK uses these details to respond to your enquiry. See our{" "}
        <Link href="/privacy-policy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" name="channel" value="website" disabled={pending}>
          {pending ? "Preparing…" : submitLabel}
        </Button>
        <Button
          type="submit"
          name="channel"
          value="whatsapp"
          disabled={pending}
          variant="outline-dark"
        >
          Continue via WhatsApp
        </Button>
      </div>
      {state.status === "ready" && (
        <div
          role="status"
          className="space-y-4 rounded-sm border border-line bg-fog p-5"
        >
          <h2 className="font-display font-bold">Your enquiry is ready</h2>
          <p className="text-sm">{state.message}</p>
          <div className="flex flex-wrap gap-3">
            {state.whatsappUrl && (
              <a
                href={state.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center bg-[#176b46] px-5 text-sm font-semibold text-white"
              >
                Open WhatsApp
              </a>
            )}
            {state.emailUrl && (
              <a
                href={state.emailUrl}
                className="inline-flex min-h-11 items-center border border-ink px-5 text-sm font-semibold"
              >
                Open email
              </a>
            )}
            {state.draft && (
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(state.draft!);
                    setCopied(true);
                  } catch {
                    setCopied(false);
                  }
                }}
                className="min-h-11 px-2 text-sm underline"
              >
                {copied ? "Copied" : "Copy enquiry"}
              </button>
            )}
          </div>
          <details className="text-sm">
            <summary className="cursor-pointer font-medium">
              Review message
            </summary>
            <pre className="mt-2 whitespace-pre-wrap break-words font-sans">
              {state.draft}
            </pre>
          </details>
        </div>
      )}
    </form>
  );
}
