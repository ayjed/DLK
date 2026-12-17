"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md" noValidate>
      <label
        htmlFor="footer-newsletter-email"
        className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-mute-dark"
      >
        Subscribe to our newsletter
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id="footer-newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="you@organisation.com"
          className="h-11 flex-1 rounded-[2px] border border-line-dark bg-ink-2 px-3 text-sm text-paper placeholder:text-mute-dark focus-visible:outline-2 focus-visible:outline-brand"
        />
        <Button type="submit" variant="light" className="shrink-0">
          Subscribe
        </Button>
      </div>
      {status === "error" ? (
        <p className="mt-2 text-xs text-brand-on-dark" role="alert">
          Enter a valid email address.
        </p>
      ) : null}
      {status === "success" ? (
        <p className="mt-2 text-xs text-mute-dark" role="status">
          Thank you. Newsletter sign-up recorded (stub).
        </p>
      ) : null}
    </form>
  );
}
