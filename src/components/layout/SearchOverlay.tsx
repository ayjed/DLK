"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { productService } from "@/lib/product-service";
import type { Category, Product } from "@/lib/types";

type SearchOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<{
    products: Product[];
    categories: Category[];
  }>({ products: [], categories: [] });
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    let active = true;
    const trimmed = query.trim();
    if (!trimmed) {
      return () => {
        active = false;
      };
    }
    productService.search(trimmed).then((res) => {
      if (active) setResults(res);
    });
    return () => {
      active = false;
    };
  }, [query]);

  if (!isOpen) return null;

  const hasQuery = query.trim().length > 0;
  const shownProducts = hasQuery ? results.products.slice(0, 6) : [];
  const shownCategories = hasQuery ? results.categories.slice(0, 4) : [];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = query.trim();
    onClose();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search catalogue"
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper"
    >
      <Container className="py-6">
        <div className="flex items-center justify-between gap-4">
          <form onSubmit={handleSubmit} className="flex flex-1 border border-line">
            <label htmlFor="overlay-search-input" className="sr-only">
              Search products and categories
            </label>
            <input
              ref={inputRef}
              id="overlay-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search coveralls, boots, uniforms, masks..."
              className="h-11 flex-1 bg-paper px-4 text-sm text-ink placeholder:text-mute focus-visible:outline-2 focus-visible:outline-brand"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="flex h-11 items-center gap-2 bg-ink px-5 text-xs font-semibold uppercase tracking-[0.12em] text-paper focus-visible:outline-2 focus-visible:outline-brand"
            >
              <Icon icon={Search} size={16} />
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-11 w-11 items-center justify-center border border-line text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-brand"
          >
            <Icon icon={X} size={20} />
          </button>
        </div>

        {hasQuery ? (
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-line pt-6 md:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
                Categories
              </p>
              {shownCategories.length === 0 ? (
                <p className="mt-2 text-sm text-mute">No matching categories.</p>
              ) : (
                <ul className="mt-2 space-y-2">
                  {shownCategories.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/product-category/${cat.slug}`}
                        onClick={onClose}
                        className="text-sm font-medium text-ink hover:text-brand"
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="md:col-span-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
                Products
              </p>
              {shownProducts.length === 0 ? (
                <p className="mt-2 text-sm text-mute">No matching products.</p>
              ) : (
                <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {shownProducts.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/product/${p.slug}`}
                        onClick={onClose}
                        className="block border border-line bg-fog px-3 py-2 text-sm font-medium text-ink hover:border-ink"
                      >
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ) : null}
      </Container>
    </div>
  );
}
