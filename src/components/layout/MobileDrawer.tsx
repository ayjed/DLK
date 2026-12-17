"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Search, X } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import {
  BULK_ENQUIRY_LINK,
  HOME_NAV_LINK,
  NAV_CATEGORIES,
  PRIMARY_NAV_LINKS,
} from "@/components/layout/nav-data";

type MobileDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  const [openCat, setOpenCat] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 flex flex-col bg-paper lg:hidden"
    >
      <div className="flex h-16 items-center justify-between border-b border-line px-4">
        <span className="font-display text-base font-extrabold uppercase tracking-[0.06em]">
          <span className="text-brand">DLK</span> Menu
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="flex h-11 w-11 items-center justify-center text-ink focus-visible:outline-2 focus-visible:outline-brand"
        >
          <Icon icon={X} size={22} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <form
          action="/search"
          method="GET"
          onSubmit={onClose}
          className="mb-6 flex border border-line"
        >
          <label htmlFor="mobile-search" className="sr-only">
            Search products
          </label>
          <input
            id="mobile-search"
            name="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search PPE, uniforms, boots..."
            className="h-11 flex-1 bg-paper px-3 text-sm text-ink placeholder:text-mute focus-visible:outline-2 focus-visible:outline-brand"
          />
          <button
            type="submit"
            aria-label="Search"
            className="flex h-11 w-11 items-center justify-center bg-ink text-paper focus-visible:outline-2 focus-visible:outline-brand"
          >
            <Icon icon={Search} size={18} />
          </button>
        </form>

        <nav aria-label="Mobile primary">
          <Link
            href={HOME_NAV_LINK.href}
            onClick={onClose}
            className="flex h-11 items-center border-b border-line text-xs font-semibold uppercase tracking-[0.12em] text-ink focus-visible:outline-2 focus-visible:outline-brand"
          >
            {HOME_NAV_LINK.label}
          </Link>
          <div className="border-b border-line py-2">
            <p className="py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
              Categories
            </p>
            {NAV_CATEGORIES.map((cat) => {
              const expanded = openCat === cat.slug;
              return (
                <div key={cat.slug} className="border-t border-line">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenCat(expanded ? null : cat.slug)}
                    className="flex h-11 w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    <span>{cat.name}</span>
                    <Icon
                      icon={ChevronDown}
                      size={16}
                      className={`transition-transform ${expanded ? "rotate-180" : ""}`}
                    />
                  </button>
                  {expanded && cat.children ? (
                    <ul className="space-y-1 pb-3 pl-3">
                      {cat.children.map((sub) => (
                        <li key={sub.slug}>
                          <Link
                            href={`/product-category/${sub.slug}`}
                            onClick={onClose}
                            className="block py-1.5 text-sm text-mute hover:text-ink"
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              );
            })}
          </div>

          <ul className="divide-y divide-line">
            {PRIMARY_NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex h-11 items-center text-xs font-semibold uppercase tracking-[0.12em] text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-6">
          <Button
            href={BULK_ENQUIRY_LINK.href}
            variant="dark"
            onClick={onClose}
            className="w-full"
          >
            {BULK_ENQUIRY_LINK.label}
          </Button>
        </div>
      </div>
    </div>
  );
}
