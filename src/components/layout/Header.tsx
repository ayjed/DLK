"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, Search, ShoppingBag, User } from "lucide-react";
import { Container } from "@/components/ui/Container";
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
  const pathname = usePathname();

  useEffect(() => {
    if (!megaOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMegaOpen(false);
        categoriesTrigger.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [megaOpen]);

  return (
    <header className="premium-header sticky top-0 z-30" onMouseLeave={() => setMegaOpen(false)}>
      <Container className="flex min-h-[76px] items-center justify-between gap-2 md:gap-5">
        <div className="flex min-w-0 items-center gap-2">
          <button type="button" onClick={() => setDrawerOpen(true)} aria-label="Open menu" aria-expanded={drawerOpen} className="premium-header-icon premium-menu-trigger">
            <Icon icon={Menu} size={22} />
          </button>
          <Link href="/" aria-label="DLK Clothing Signatures home" className="flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-brand">
            <Image src="/images/dlk-logo-transparent.webp" alt="" width={48} height={48} className="shrink-0" />
            <span className="hidden max-w-[10ch] font-display text-[13px] font-bold leading-tight sm:block">
              Clothing Signatures
            </span>
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-8">
            <li>
              <Link href={HOME_NAV_LINK.href} aria-current={pathname === "/" ? "page" : undefined} className="premium-nav-link">{HOME_NAV_LINK.label}</Link>
            </li>
            <li onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setMegaOpen(false);
            }}>
              <button
                ref={categoriesTrigger}
                type="button"
                aria-expanded={megaOpen}
                aria-controls={megaOpen ? "desktop-product-categories" : undefined}
                onClick={() => setMegaOpen(true)}
                onMouseEnter={() => setMegaOpen(true)}
                className="premium-nav-link inline-flex items-center gap-1.5"
              >
                Categories <Icon icon={ChevronDown} size={14} className={megaOpen ? "rotate-180" : ""} />
              </button>
              <MegaMenu isOpen={megaOpen} onClose={() => setMegaOpen(false)} />
            </li>
            {PRIMARY_NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="premium-nav-link">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-0.5 md:gap-1">
          <button type="button" onClick={() => setSearchOpen(true)} className="premium-header-icon" aria-label="Search">
            <Icon icon={Search} size={20} />
          </button>
          <Link href="/my-account" className="premium-header-icon" aria-label="Account">
            <Icon icon={User} size={20} />
          </Link>
          <button type="button" onClick={() => setCartOpen(true)} className="premium-header-icon relative" aria-label={`Cart (${totalCount})`}>
            <Icon icon={ShoppingBag} size={20} />
            {totalCount > 0 && <span className="premium-cart-count">{totalCount}</span>}
          </button>
          <Link href={BULK_ENQUIRY_LINK.href} className="premium-header-cta ml-2 hidden lg:inline-flex">
            {BULK_ENQUIRY_LINK.label} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Container>
      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
