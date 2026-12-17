# DLK Redesign: Progress Tracker

Updated by the agent at the end of every phase. Spec lives in `DLK_SOURCE_OF_TRUTH.md`.

**Status legend:** `Not started` · `In progress` · `Needs review` · `Blocked` · `Done`
**Rule:** only one phase is `In progress` at a time. A phase becomes `Done` only after the owner approves it.

---

## 1. Phase overview

| # | Phase | Status | Depends on |
|---|-------|--------|------------|
| 0 | Project scaffold | Blocked | none |
| 1 | Design system and primitives | Not started | 0 |
| 2 | Layout shell (utility bar, header, mega menu, drawer, footer) | Not started | 1 |
| 3 | Data layer and seed content | Not started | 0 |
| 4 | Homepage, top half | Not started | 1, 2, 3 |
| 5 | Homepage, bottom half and visual match | Not started | 4 |
| 6 | Catalogue: listing, product page, search, collections | Not started | 2, 3 |
| 7 | Content and conversion pages | Not started | 2 |
| 8 | Account, cart and price gating | Not started | 3, 6 |
| 9 | SEO, performance and accessibility | Not started | 4–8 |
| 10 | QA, integrations and launch prep | Not started | 9 |

Phases 1 and 3 can be built in either order, but the agent should still do them one at a time.

---

## 2. Phase detail

### Phase 0: Project scaffold
- [x] 0.1 Create the Next.js app in the project root: App Router, TypeScript, Tailwind, ESLint, `src/` directory, import alias `@/*`. Keep the four spec files and `reference/` untouched.
- [x] 0.2 Add `next/font` for Archivo (display) and IBM Plex Sans (body); expose as CSS variables.
- [x] 0.3 Create the folder structure from Source of Truth §9 (`components/ui|layout|home|catalog`, `data`, `lib`, `public/brand`, `public/images`).
- [x] 0.4 Add Prettier and npm scripts: `dev`, `build`, `lint`, `typecheck`, `format`.
- [x] 0.5 Add `.env.example` (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_SHOW_UNCONFIRMED`) and a README with run instructions.
- [x] 0.6 Initialise git with a sensible `.gitignore` and a first commit.

**Accept when:** `npm run dev` serves a page using the two fonts; `typecheck`, `lint` and `build` pass.

### Phase 1: Design system and primitives
- [ ] 1.1 Tokens from §4.2 to §4.4 in `globals.css` and the Tailwind theme (colours, type scale, container, radius 0).
- [ ] 1.2 `Container`, `Section`, `SectionTitle`.
- [ ] 1.3 `Button` with four variants (`light`, `outline-light`, `dark`, `outline-dark`), link and button forms, focus ring.
- [ ] 1.4 `TextLink`, `ImagePlaceholder` (shows slot name + size), icon wrapper over `lucide-react`.
- [ ] 1.5 Dev-only `/styleguide` route showing every token and primitive on light and dark backgrounds.

**Accept when:** the styleguide matches §4 exactly; contrast pairs listed in §4.2 are verified; no hard-coded hex in components.

### Phase 2: Layout shell
- [ ] 2.1 `UtilityBar` (§5.1), hidden below `md`.
- [ ] 2.2 `Header`: sticky, logo (placeholder wordmark until SVG exists), Search / Account / Cart icons with count.
- [ ] 2.3 Primary nav row with **Bulk Inquiry** button (§5.2).
- [ ] 2.4 `MegaMenu` built from the category tree; hover and keyboard-focus on desktop; Esc closes.
- [ ] 2.5 `MobileDrawer` with category accordion and search row; focus trap; Esc closes.
- [ ] 2.6 `Footer` with four columns, newsletter form (stub) and bottom bar (§5.12).
- [ ] 2.7 Skip link and landmark roles (`header`, `nav`, `main`, `footer`).
- [ ] 2.8 Root layout wires all of the above; 404 page in the same style.

**Accept when:** navigation works by mouse, touch and keyboard at 390 / 768 / 1440; no layout shift when the sticky header engages.

### Phase 3: Data layer and seed content
- [ ] 3.1 Types: `Category`, `Product`, `Collection`, `Facility`, `PressPost`, `SiteInfo`.
- [ ] 3.2 `categories.ts`: the full tree from §7.2 with exact slugs and display names.
- [ ] 3.3 `products.ts`: all 24 seed products from §8 with only the real details given; `unverified: true` on the two mockup-only items.
- [ ] 3.4 `collections.ts` (`peak-picks`, `top-sellers`), `press.ts` (two real posts, body marked `TODO(owner)`), `site.ts` (verified facts from §3 only).
- [ ] 3.5 `ProductService` interface + mock implementation: `getProducts`, `getProduct`, `getCategoryTree`, `getProductsByCategory`, `getCollection`, `search`.
- [ ] 3.6 Mock `AuthProvider` and `usePriceVisibility()` hook (§11).
- [ ] 3.7 Unit tests for slug lookup, category ancestry and search (Vitest or similar).

**Accept when:** every slug in §7.2 and §8 resolves; no component imports seed files directly (they go through `ProductService`).

### Phase 4: Homepage, top half
- [ ] 4.1 `Hero` (§5.3) with the single load animation and reduced-motion fallback.
- [ ] 4.2 `CategoryIconRow` with 8 tiles and correct links (§5.4); snap scroll on mobile.
- [ ] 4.3 `CollectionTile` and Popular Collections (§5.5).
- [ ] 4.4 `ProductCard` and Featured Products (§5.6), with the three price states (§4.5).
- [ ] 4.5 Run the **visual comparison** prompt for these sections.

**Accept when:** top half matches the mockup's layout at 1440 and 390; hero image is `priority`; placeholders appear where images are missing.

### Phase 5: Homepage, bottom half and visual match
- [ ] 5.1 `ManufacturingBanner` (§5.7).
- [ ] 5.2 `FacilityCard` grid (§5.8); unconfirmed cards hidden when `NEXT_PUBLIC_SHOW_UNCONFIRMED` is false.
- [ ] 5.3 `AppBanner` with the two real store links (§5.9).
- [ ] 5.4 `CategoryTile` 2×2 (§5.10).
- [ ] 5.5 `SupplyColumns` (§5.11).
- [ ] 5.6 Full-page **visual comparison** pass at 1440 / 1024 / 768 / 390 and fix every difference.
- [ ] 5.7 Homepage metadata and `Organization` JSON-LD.

**Accept when:** the full homepage matches the mockup's structure; every link on the page resolves to a real route (stub pages allowed).

### Phase 6: Catalogue
- [ ] 6.1 `/shop` and `/product-category/[...slug]`: breadcrumbs, filter panel (category, sort), grid, pagination, empty state.
- [ ] 6.2 `/product/[slug]`: gallery, name, category, details list, regulatory line if present, price state, **Request a quote** button (`/bulk-custom?product=<slug>`), related products.
- [ ] 6.3 `SearchOverlay` typeahead and `/search?q=` results page.
- [ ] 6.4 `/new-arrivals` and `/collections/[slug]`.
- [ ] 6.5 `Product` and `BreadcrumbList` JSON-LD.

**Accept when:** every URL pattern in §7.1 for catalogue pages works with the live slugs; filters and sort work without a full page reload.

### Phase 7: Content and conversion pages
- [ ] 7.1 `/bulk-custom` with `QuoteForm` (§11), reads `?product=`, server-side validation, success state.
- [ ] 7.2 `/about-us` using only verified facts (§3); gaps marked `TODO(owner)`.
- [ ] 7.3 `/factory` with sections for factory, showroom, distribution (unconfirmed parts gated).
- [ ] 7.4 `/contact` with form, address, `tel:` link, map placeholder.
- [ ] 7.5 `/blog` listing and `/blog/[slug]`; 301 redirects from the old root-level post URLs (§7.1).
- [ ] 7.6 `/term-conditions` and `/privacy-policy` shells (content `TODO(owner)`).

**Accept when:** all forms validate, show inline errors, and show a success state; redirects verified.

### Phase 8: Account, cart and price gating
- [ ] 8.1 `/my-account`: login / register UI (mock auth), logged-in state, sign out.
- [ ] 8.2 Price gating flows through `usePriceVisibility()` everywhere prices could appear.
- [ ] 8.3 `CartDrawer` and `/cart`: add/remove/quantity, persisted client-side, "request a quote instead" CTA at the end.
- [ ] 8.4 `/order-tracking` form with stub response.
- [ ] 8.5 Wishlist and compare: **only if the owner chose to keep them** (Source of Truth §14, Q8); otherwise add the 301s.

**Accept when:** logged-out and logged-in states both render correctly on home, category and product pages.

### Phase 9: SEO, performance and accessibility
- [ ] 9.1 Metadata API on every route; canonical URLs; Open Graph / Twitter images.
- [ ] 9.2 `sitemap.xml`, `robots.txt`, and a redirect map file for any legacy URL not yet covered.
- [ ] 9.3 Image audit: `sizes` correct, AVIF/WebP, no oversized files, hero preloaded.
- [ ] 9.4 JS audit: homepage client islands limited to menu, drawer, search, cart.
- [ ] 9.5 Accessibility audit (axe or equivalent) plus manual keyboard and screen-reader pass.
- [ ] 9.6 Lighthouse mobile ≥ 90 performance on `/`, `/shop`, one category, one product.

**Accept when:** all targets in Source of Truth §12 are met and recorded in the Change log.

### Phase 10: QA, integrations and launch prep
- [ ] 10.1 Cross-browser check (Chrome, Safari, Firefox, Android Chrome, iOS Safari).
- [ ] 10.2 Quote form and contact form deliver to a real inbox (email service) and/or WhatsApp, as the owner decides.
- [ ] 10.3 Newsletter connected to the chosen service.
- [ ] 10.4 Swap in real photography and logo SVG; remove every `ImagePlaceholder` still in use.
- [ ] 10.5 Resolve or document every `TODO(owner)`.
- [ ] 10.6 If the owner chose headless WooCommerce: implement `WooProductService` behind the existing interface.
- [ ] 10.7 Deployment config, environment variables, domain cut-over checklist, 301 map verified against the live sitemap.
- [ ] 10.8 Handover README: how to run, build, deploy, edit content.

**Accept when:** the owner signs off on a staging URL.

---

## 3. Needs from owner (living list)

| # | Item | Needed by phase | Status |
|---|------|-----------------|--------|
| 1 | Logo SVG (colour and light versions), favicon | 2 | Waiting |
| 2 | Real photos for every slot in Source of Truth §10 | 4 (placeholders until then) | Waiting |
| 3 | Contact email address | 2 | Waiting |
| 4 | Backend decision: keep WooCommerce or not (D9) | 3 | Waiting |
| 5 | Showroom: exists? address and hours | 5 | Waiting |
| 6 | Distribution coverage: is "nationwide" accurate? | 5 | Waiting |
| 7 | Do the Steel-Toe Safety Boot and Tactical Backpack exist? Real names | 4 | Waiting |
| 8 | Peak Picks / Top Sellers product lists | 4 | Waiting |
| 9 | Any real certifications or standards to display | 5 | Waiting |
| 10 | Wishlist and compare: keep or drop | 8 | Waiting |
| 11 | App screenshots for the app banner | 5 | Waiting |
| 12 | Newsletter service; social links; footer credit line | 10 | Waiting |
| 13 | Hosting and domain cut-over plan (D8) | 10 | Waiting |
| 14 | Legal page content (Terms, Privacy) | 7 | Waiting |
| 15 | Real body text for the two press posts | 7 | Waiting |

---

## 4. Decisions log

| Date | Decision | By |
|------|----------|----|
| | D1 Next.js + TypeScript + Tailwind | Owner |
| | D2 Typed data layer with `ProductService`, no live backend in v1 | Assumed |
| | D3 Prices gated behind login | Carried from live site |
| | D4 No discount badges / Deals of the Day | Mockup |
| | D5 URL parity with the live site | Decided |
| | D6 Real photos only; mockup photos never ship | Decided |
| | D7 Archivo + IBM Plex Sans | Decided |

*(Agent: add a row, with the date, whenever a decision is made or an open question is answered.)*

---

## 5. Change log

*(Agent: one dated line per phase update, newest at the bottom. Include what changed and any numbers, such as Lighthouse scores.)*

| Date | Phase | Entry |
|------|-------|-------|
| 2026-12-17 | 0 | Scaffolded Next.js 16.5.3 (App Router, TS, Tailwind, ESLint), configured Archivo + IBM Plex Sans fonts, created §9 folder structure, added Prettier, `.env.example`, `README.md`. `typecheck` and `lint` pass; `next build` blocked by Windows Application Control policy on `next-swc.win32-x64-msvc.node`. |

---

## 6. Known issues and blockers

*(Agent: list anything that is broken or blocked, with the phase it affects. Remove the row when resolved and note it in the Change log.)*

| # | Issue | Phase | Severity | Status |
|---|-------|-------|----------|--------|
| 1 | Windows Application Control policy blocks `node_modules/@next/swc-win32-x64-msvc/next-swc.win32-x64-msvc.node`, causing `next build` to fail | 0 | High | Open |
