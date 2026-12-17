"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, Search, ShoppingBag, User } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { BULK_ENQUIRY_LINK, HOME_NAV_LINK, PRIMARY_NAV_LINKS } from "@/components/layout/nav-data";
import { useCart } from "@/lib/cart";

export function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const categoriesTrigger = useRef<HTMLButtonElement>(null);
  const { totalCount } = useCart();

  useEffect(() => {
    if (!megaOpen) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMegaOpen(false);
        categoriesTrigger.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [megaOpen]);

  return (
    <header
      className="sticky top-0 z-30 border-b border-line bg-paper"
      onMouseLeave={() => setMegaOpen(false)}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            className="flex h-11 w-11 items-center justify-center text-ink md:hidden focus-visible:outline-2 focus-visible:outline-brand"
          >
            <Icon icon={Menu} size={22} />
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-brand"
          >
            <Image src="/images/dlk-logo-transparent.webp" alt="DLK" width={44} height={44} className="shrink-0" />
            <span className="hidden text-[11px] font-semibold uppercase tracking-[0.1em] text-ink sm:inline">
              Clothing Signatures Limited
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2 md:gap-5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex h-11 items-center gap-2 px-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:text-mute focus-visible:outline-2 focus-visible:outline-brand"
            aria-label="Search"
          >
            <Icon icon={Search} size={18} />
            <span className="hidden md:inline">Search</span>
          </button>
          <Link
            href="/my-account"
            className="flex h-11 items-center gap-2 px-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:text-mute focus-visible:outline-2 focus-visible:outline-brand"
            aria-label="Account"
          >
            <Icon icon={User} size={18} />
            <span className="hidden md:inline">Account</span>
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex h-11 items-center gap-2 px-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:text-mute focus-visible:outline-2 focus-visible:outline-brand"
            aria-label={`Cart (${totalCount})`}
          >
            <Icon icon={ShoppingBag} size={18} />
            <span className="hidden md:inline">Cart ({totalCount})</span>
          </button>
        </div>
      </Container>

      <nav
        aria-label="Primary"
        className="hidden border-t border-line bg-paper md:block"
      >
        <Container className="flex h-12 items-center justify-between">
          <ul className="flex items-center gap-6">
            <li>
              <Link
                href={HOME_NAV_LINK.href}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
              >
                {HOME_NAV_LINK.label}
              </Link>
            </li>
            <li
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setMegaOpen(false);
                }
              }}
            >
              <button
                ref={categoriesTrigger}
                type="button"
                aria-expanded={megaOpen}
                aria-controls={megaOpen ? "desktop-product-categories" : undefined}
                onClick={() => setMegaOpen(true)}
                onMouseEnter={() => setMegaOpen(true)}
                className="inline-flex h-11 items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
              >
                Categories
                <Icon icon={ChevronDown} size={14} />
              </button>
              <MegaMenu isOpen={megaOpen} onClose={() => setMegaOpen(false)} />
            </li>
            {PRIMARY_NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Button href={BULK_ENQUIRY_LINK.href} variant="outline-dark" className="h-9 px-4">
            {BULK_ENQUIRY_LINK.label}
          </Button>
        </Container>
      </nav>

      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
