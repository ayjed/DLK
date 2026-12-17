"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth";

export function AccountClient() {
  const { isLoggedIn, userEmail, login, logout } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (isLoggedIn) {
    return (
      <div className="max-w-xl border border-line bg-fog p-6 md:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
          Signed in
        </p>
        <h2 className="mt-2 font-display text-xl font-bold uppercase tracking-[0.04em] text-ink">
          {userEmail}
        </h2>
        <p className="mt-2 text-sm text-mute">
          Price visibility is enabled across the catalogue (mock session).
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/shop" variant="dark">
            Browse catalogue
          </Button>
          <Button href="/bulk-custom" variant="outline-dark">
            Request a quote
          </Button>
          <Button type="button" variant="outline-dark" onClick={logout}>
            Sign out
          </Button>
        </div>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.trim().length < 4) {
      setError("Enter a password of at least 4 characters.");
      return;
    }
    if (mode === "register" && !organisation.trim()) {
      setError("Enter your organisation or full name.");
      return;
    }
    setError(null);
    login(email);
  }

  return (
    <div className="max-w-md border border-line bg-paper p-6 md:p-8">
      <div className="mb-6 flex border-b border-line">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setError(null);
          }}
          className={`flex-1 pb-3 text-xs font-semibold uppercase tracking-[0.12em] ${
            mode === "login"
              ? "border-b-2 border-ink text-ink"
              : "text-mute hover:text-ink"
          }`}
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("register");
            setError(null);
          }}
          className={`flex-1 pb-3 text-xs font-semibold uppercase tracking-[0.12em] ${
            mode === "register"
              ? "border-b-2 border-ink text-ink"
              : "text-mute hover:text-ink"
          }`}
        >
          Register
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {error ? (
          <p role="alert" className="border border-brand bg-fog px-3 py-2 text-xs text-brand">
            {error}
          </p>
        ) : null}

        {mode === "register" ? (
          <div>
            <label htmlFor="acc-org" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
              Organisation or full name *
            </label>
            <input
              id="acc-org"
              type="text"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
            />
          </div>
        ) : null}

        <div>
          <label htmlFor="acc-email" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
            Email *
          </label>
          <input
            id="acc-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
          />
        </div>

        <div>
          <label htmlFor="acc-password" className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink">
            Password *
          </label>
          <input
            id="acc-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 h-11 w-full rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
          />
        </div>

        <Button type="submit" variant="dark" className="w-full">
          {mode === "login" ? "Sign in" : "Create account"}
        </Button>
      </form>
    </div>
  );
}
