# DLK Clothing Signatures: Website Redesign
## SOURCE OF TRUTH (v1.0)

- Visual reference: `reference/homepage-mockup.png` (homepage only, 864×1152, low resolution)
- Live site being replaced: https://dlk.com.ng/ (WordPress + WooCommerce + Slider Revolution)
- Precedence when files disagree: **this file > DLK_PROGRESS_TRACKER.md > DLK_ANTIGRAVITY_PROMPT.md > agent assumptions.**
- The mockup is the reference for layout, mood and hierarchy. It is **not** a spec for copy: most of its text is garbled (AI-generated). Copy comes from this file.
- Anything marked `OPEN` must be asked about, never guessed.

---

## 1. Project summary

DLK Clothing Signatures Limited manufactures garments, PPE, footwear (including shoe outsoles) and bags at its factories in Lugbe, Abuja. It is a division of DLK Resources LTD.

The live site is a dated retail-style store: "Deals of the Day", tabbed product blocks, a blog called "Innovative Gadgets", prices hidden behind login. The redesign repositions DLK as a **factory-direct industrial supplier**: dark, confident, photography-led. Bulk and custom enquiries become the main conversion; the shop is the second.

- **Audience (inferred from the mockup and product range):** procurement and admin buyers at security firms, paramilitary and government bodies, schools, hotels, hospitals, contractors. Secondary: individual shoppers.
- **Homepage job:** get a visitor to (1) request a quote, or (2) reach the right product category in two clicks.
- **Device reality:** mobile-first. Many visitors are on Nigerian mobile data. Design at 390px first and keep page weight low.

---

## 2. Decisions and assumptions

| ID | Decision | Status |
|----|----------|--------|
| D1 | Stack: **Next.js (App Router, latest stable) + TypeScript (strict) + Tailwind CSS** | Decided (SEO) |
| D2 | No live backend in v1. Build a typed data layer behind a `ProductService` interface so the WooCommerce REST API can be plugged in later (headless) | Assumed |
| D3 | Prices stay **gated behind login**, as on the live site | Carried over |
| D4 | No discount badges and no "Deals of the Day" (the mockup drops them, and prices are hidden anyway) | Decided |
| D5 | Keep the live site's URL structure (see §7) so existing Google rankings survive; 301 anything that changes | Decided |
| D6 | Photos in the mockup are AI-generated stand-ins. **Never ship them.** Use `ImagePlaceholder` until real DLK photos are supplied (see §10) | Decided |
| D7 | Fonts: **Archivo** (display, variable width axis) + **IBM Plex Sans** (body), via `next/font` | Decided |
| D8 | Hosting and domain cut-over from WordPress | OPEN |
| D9 | Whether WordPress/WooCommerce stays as the product backend after launch | OPEN |

---

## 3. Verified business facts (from the live site; use these exactly, invent nothing else)

- **Legal name:** DLK Clothing Signatures Limited. Division of DLK Resources LTD.
- **Description (live site):** a Garment, PPE, Shoe and Outsole manufacturing company with factories located in Lugbe, Abuja.
- **Address:** Plot A345, Emeka Nwafor Street, Near Setraco Quarters, Aco Amac Estate, Sabon Lugbe, Airport Road, Abuja.
- **Phone:** +234 703 986 3757
- **Email:** `OPEN`. The live site hides it behind Cloudflare protection. Read it from `NEXT_PUBLIC_CONTACT_EMAIL`; render nothing if unset.
- **Mobile apps:**
  - Google Play: https://play.google.com/store/apps/details?id=com.shopdlk.app
  - App Store: https://apps.apple.com/us/app/dlk-clothing-signatures/id1569447907
- **Press (existing posts):**
  - "VP Osinbajo visits to DLK Clothing Signature Limited", 12 May 2022
  - "DLK Exhibiting at Intra Africa Trade Fair", 4 April 2022
- **Regulatory fact on file:** Sterilized Disposable Mask [Blue], NAFDAC REG. NO: A3-100274.
- **Do not claim** ISO, EN, SON or any other certification, client names, years in business, staff counts or delivery coverage unless the owner confirms. The mockup's phrases like "certified" and "nationwide" are unverified (see §14).
- Old logo file: https://dlk.com.ng/wp-content/uploads/2021/08/cropped-New-Logo-DLK-300x300.png (low-res square icon). The mockup shows a red swoosh "DLK" wordmark with the tagline "DLK Clothing Signatures Limited". An SVG is needed from the owner (§10).

---

## 4. Design system

### 4.1 Direction (taken from the mockup)
Monochrome industrial: white pages, near-black feature bands, light-grey product surfaces, one red accent from the logo. Sharp rectangles (no pill buttons, no rounded cards). Photography does the talking. Small, uppercase, widely tracked labels and buttons. Left-aligned everything except the footer newsletter. No shadows; structure comes from 1px lines and flat colour fields.

**Spend the boldness in one place: the hero.** Everything else stays quiet and disciplined.

### 4.2 Colour tokens
Define in `src/app/globals.css` as CSS variables and map into the Tailwind theme. **No hard-coded hex values in components.**

```css
:root {
  --ink:        #111111; /* dark bands, primary text */
  --ink-2:      #1C1C1C; /* raised surface on dark */
  --paper:      #FFFFFF;
  --fog:        #F4F4F4; /* product image backgrounds, utility bar */
  --line:       #E3E3E3; /* 1px borders on light */
  --line-dark:  #2E2E2E; /* 1px borders on dark */
  --mute:       #6B6B6B; /* secondary text on light (5.3:1 on white) */
  --mute-dark:  #A8A8A8; /* secondary text on dark */
  --brand:      #D6202A; /* red on light; sample exact value from the logo SVG */
  --brand-on-dark: #FF4B55; /* red text on dark (5.7:1 on --ink) */
}
```

Red is for: the logo, one caption ("Shop collection"), focus rings, error states. Not for large fills.

### 4.3 Typography

| Role | Font | Spec |
|------|------|------|
| Hero H1 | Archivo 800, `font-stretch: 112%`, uppercase | 28px mobile to 44px desktop, line-height 1.05, tracking 0 |
| Section title | Archivo 700, uppercase | 15–16px, tracking 0.14em |
| Card title / product name | IBM Plex Sans 600, sentence case | 14–15px |
| Body | IBM Plex Sans 400 | 16px, line-height 1.6, max line length 65ch |
| Nav / buttons / small labels | IBM Plex Sans 600, uppercase | 11–12px, tracking 0.12em |
| Meta / category tag | IBM Plex Sans 500, uppercase | 10–11px, tracking 0.1em, `--mute` |

Use `next/font/google` for both (`display: swap`). Archivo needs the `wdth` axis; if the axis isn't available through `next/font`, fall back to Archivo at weight 800 without width stretch.

### 4.4 Layout, spacing, radius
- Container: max-width **1280px**, side padding 16px (mobile) / 24px (md+).
- Section vertical rhythm: 64px desktop / 40px mobile.
- Grid gap: 24px desktop / 16px mobile.
- Border radius: **0**. (2px allowed only on form inputs.)
- Breakpoints: Tailwind defaults (640 / 768 / 1024 / 1280). QA at **390, 768, 1024, 1440**.

### 4.5 Components

**Button** (height 44px, padding 0 24px, uppercase 12px / 0.12em / 600, radius 0)

| Variant | Use | Style |
|---------|-----|-------|
| `light` | primary on dark | bg `--paper`, text `--ink` |
| `outline-light` | secondary on dark | 1px `--paper` border, text `--paper` |
| `dark` | primary on light | bg `--ink`, text `--paper` |
| `outline-dark` | secondary on light | 1px `--ink` border, text `--ink` |

Hover: invert fill/outline over 150ms. Focus-visible: 2px `--brand` outline with 2px offset. Never remove outlines.

**Product card:** 1:1 image on `--fog` with `--line` border, `object-contain`, 16px padding inside. Below: category tag (meta style), product name, a price line. Whole card is one link.
- Logged out: `Login to see price` (link to `/my-account`).
- Logged in but no `priceNgn` in data: `Request a quote` (link to `/bulk-custom?product=<slug>`).
- Logged in with price: formatted `₦` via `Intl.NumberFormat("en-NG")`.

**Collection / category tile:** image fills the tile, bottom-up black gradient (0.75 to 0 opacity), label bottom-left in white (Archivo 700 uppercase 16–18px), optional one-line caption under it in `--mute-dark` or `--brand-on-dark`. Hover: image scales to 1.03 over 400ms. Nothing else moves.

**Icon tile (category row):** 72px square on `--fog` with `--line` border, product cut-out centred, 11px uppercase label below.

### 4.6 Motion
- **One** orchestrated moment: hero on page load. Image eases from scale 1.04 to 1 over 1.2s; headline and subtext fade up once, 120ms stagger.
- Everything else is response to user action (hover, open, expand). **No scroll-triggered fade-ins on sections.**
- Honour `prefers-reduced-motion: reduce` (disable the hero animation and the tile zoom).

### 4.7 Copy rules
- Sentence case for body copy, product names and descriptions. Uppercase only where this file says so (nav, buttons, section titles, tags).
- Buttons name the action: "Request a quote", "Shop now", "Download on the App Store". Never "Submit" or "Click here".
- No filler marketing ("world-class", "cutting-edge"). State what DLK makes and what the buyer can do.
- Currency: Nigerian naira `₦`. Phone numbers as `+234 703 986 3757`.

---

## 5. Homepage spec (top to bottom)

```
┌──────────────────────────────────────────────┐
│ Utility bar (32px, --fog)                    │
├──────────────────────────────────────────────┤
│ Header: logo        Search  Account  Cart(0) │
│ Nav: New Arrivals · Categories · … [Bulk Inquiry]│
├──────────────────────────────────────────────┤
│ HERO (full-bleed, dark, 520px)               │
├──────────────────────────────────────────────┤
│ Icon row: 8 category tiles                   │
│ POPULAR COLLECTIONS: 4 tall image tiles      │
│ FEATURED PRODUCTS: 4 product cards           │
├──────────────────────────────────────────────┤
│ MANUFACTURING BANNER (dark band, split)      │
│ OUR FACILITIES & SHOWROOMS: 3 cards          │
│ APP BANNER (dark band)                       │
│ CATEGORY TILES 2×2                           │
│ BULK, CUSTOM & RETAIL SUPPLY: 3 columns      │
├──────────────────────────────────────────────┤
│ FOOTER (dark)                                │
└──────────────────────────────────────────────┘
```

### 5.1 Utility bar
- Background `--fog`, 11px uppercase text, height 32px, hidden below `md`.
- Left: links to Footwear, PPE, Service Uniforms.
- Right: phone `+234 703 986 3757` (a `tel:` link), `Contact us`, and the label `Factory direct, Lugbe, Abuja`.

### 5.2 Header and navigation
- Sticky header, white, 1px `--line` bottom border, 64px tall. Logo left (links to `/`). Right: Search, Account, Cart `(0)` as icon + label (label hidden on mobile).
- Nav row beneath (desktop): **New Arrivals · Categories · Collections · Bulk & Custom · Factory · About**, with an outline-dark button **Bulk Inquiry** on the far right (links to `/bulk-custom`).
- **Categories** opens a mega menu built from the category tree in §7.2 (hover and keyboard focus on desktop). Level 1 as columns, level 2 as links beneath.
- Mobile: hamburger opens a full-height drawer; categories become an accordion; search is the first row.
- Old nav items kept elsewhere: Contact Us (utility bar + footer), Order Tracking (footer), Our Press (footer), Shop (Categories menu + `/shop`).

### 5.3 Hero
- Full-bleed, min-height 520px desktop / 480px mobile. Background: factory interior with five workers in different DLK uniforms and PPE standing at the right (white protective suit, tan coverall, hi-vis vest, blue shirt, navy uniform). Slot: `hero-main`.
- Overlay: `linear-gradient(90deg, rgb(0 0 0 / .85) 0%, rgb(0 0 0 / .55) 45%, rgb(0 0 0 / 0) 80%)`. On mobile use a bottom-up gradient and place text at the bottom.
- Text block, left, max-width 560px:
  - Eyebrow (meta style, `--mute-dark`): `The modern industrial standard`
  - H1 (exact): `AVAILABLE NOW — PRECISION-CRAFTED INDUSTRIAL GEAR & UNIFORMS, READY TO DEPLOY.`
  - Subtext (16px, `--mute-dark`, max 2 lines): `Safety wear, uniforms, footwear and bags made at our factory in Abuja and supplied direct to organisations and individuals.`
  - Buttons: `light` **Shop now** → `/shop`; `outline-light` **Request quote** → `/bulk-custom`.
- The H1 is allowed to wrap to 3 or 4 lines. Never shrink it below 28px.

### 5.4 Category icon row
Eight icon tiles, one row on desktop (equal columns), horizontal scroll with snap on mobile.

| Label | Links to |
|-------|----------|
| PPE Coveralls | `/product-category/personal-protective-equipment-ppe/coverall-vests` |
| Tactical Boots | `/product-category/footwear/boots/desert-boots` |
| Safety Vests | `/product-category/personal-protective-equipment-ppe/coverall-vests` |
| Security Uniforms | `/product-category/garments/service-uniforms/security-uniform` |
| Medical Wear | `/product-category/personal-protective-equipment-ppe/medical-wears` |
| Heavy-Duty Bags | `/product-category/bags-2` |
| Corporate Shoes | `/product-category/footwear/shoes-2/cover-shoes` |
| Protective Masks | `/product-category/face-mask` |

Images: cut-out product shots on neutral background (slots `icon-*`).

### 5.5 Popular collections
Section title `POPULAR COLLECTIONS`. Four tall tiles (aspect 4:5), 4 columns on desktop, 2×2 on mobile.

| Label | Caption | Links to | Image content |
|-------|---------|----------|---------------|
| Peak Picks | View collection | `/collections/peak-picks` | military-style boots on camouflage |
| Top Sellers | View collection | `/collections/top-sellers` | hi-vis workwear and helmets |
| Industrial PPE | View collection | `/product-category/personal-protective-equipment-ppe` | orange vest, ear defenders, helmet |
| Service Uniforms | View collection | `/product-category/garments/service-uniforms` | uniformed security officers |

`Peak Picks` and `Top Sellers` are hand-curated lists in the seed data (no sales data exists). Mark them `TODO(owner): confirm curation`.

### 5.6 Featured products
Section title `FEATURED PRODUCTS`, one-line subtext: `Built for demanding industrial and service work.` Four product cards (4 columns desktop, 2 mobile). Use these, in this order:

1. DLK Steel-Toe Safety Boot (`TBC name`, mockup-only product)
2. Fluorescent Zip-Front Coverall
3. Safety Vest, Reflective (Orange)
4. DLK Tactical Backpack (`TBC name`, mockup-only product)

Cards follow §4.5. A text link `View all products` sits right-aligned on the section title row → `/shop`.

### 5.7 Manufacturing banner ("A White Glove Manufacturing Experience")
Full-bleed `--ink` band, ~300px tall, split 50/50 (stacked on mobile).
- Left: two images side by side (slots `mfg-floor`: workers at sewing line; `mfg-detail`: navy uniform on mannequin or close-up of finishing).
- Right: eyebrow-free. H2 (Archivo 700 uppercase 20–24px): `A white glove manufacturing experience`. Body (`--mute-dark`): `Every order is made at our factory in Lugbe, Abuja. Choose logo embroidery or printing, colours and sizes to your requirements.` Buttons: `light` **Request a quote** → `/bulk-custom`; `outline-light` **Contact our team** → `/contact`.

### 5.8 Our facilities and showrooms
Section title `OUR FACILITIES & SHOWROOMS`. Three cards (image 16:10, title, one line, `Learn more` underlined link). 3 columns desktop; horizontal scroll on mobile.

| Title | Line | Link |
|-------|------|------|
| Lugbe Factory, Abuja | Garment, PPE, footwear and outsole production under one roof. | `/factory` |
| Abuja Showroom | `OPEN` (confirm it exists, address, hours) | `/factory#showroom` |
| Distribution | `OPEN` (confirm delivery coverage before using "nationwide") | `/factory#distribution` |

Until the owner confirms, render the showroom and distribution cards with `TODO(owner)` copy in code and hide them in production builds (`NEXT_PUBLIC_SHOW_UNCONFIRMED=false`).

### 5.9 App banner
Full-bleed `--ink` band, ~220px. Left: H2 `The DLK Clothing app`, body `Shopping made easy with our mobile app.`, two store buttons (official App Store and Google Play badges; real links in §3; open in new tab with `rel="noopener noreferrer"`). Right: two overlapping phone mockups showing app screens (slot `app-screens`; use `ImagePlaceholder` inside a phone frame until real screenshots exist).

### 5.10 Category tiles (2×2)
Four wide tiles (aspect 16:7), 2×2 on desktop, 1 column on mobile. Label bottom-left in white; the first tile carries the red caption `Shop collection` in `--brand-on-dark`.

| Label | Links to |
|-------|----------|
| Footwear & Boots | `/product-category/footwear` |
| Personal Protective Equipment | `/product-category/personal-protective-equipment-ppe` |
| Service & Security Uniforms | `/product-category/garments/service-uniforms` |
| Bags & Accessories | `/product-category/bags-2` |

### 5.11 Bulk, custom and retail supply
Section title `BULK, CUSTOM & RETAIL SUPPLY`. Three columns separated by 1px vertical `--line` dividers (stack with horizontal dividers on mobile). Each: 28px line icon, uppercase 13px title, 2–3 line description, `--mute`.

| Title | Description | Link |
|-------|-------------|------|
| Shop online | Browse the full catalogue of PPE, uniforms, footwear and bags. | `/shop` |
| Custom manufacturing | Made to your requirements, with logo embroidery or printing, colours and sizes. | `/bulk-custom` |
| Bulk and corporate orders | Supply for organisations, schools, security firms and hotels. Send us your quantities for a quote. | `/bulk-custom` |

### 5.12 Footer
Full-bleed `--ink`. Top row: logo + one-line tagline (left), newsletter (right: label `Subscribe to our newsletter`, email input, `light` button **Subscribe**; stub handler for now). Four link columns beneath, then a bottom bar with `© {current year} DLK Clothing Signatures Ltd. All rights reserved.`

| Column | Content |
|--------|---------|
| The factory | Address, `tel:` phone, email (if set) |
| Categories | Footwear & Boots, PPE, Service Uniforms, School Uniforms, Bags, Hotel Industry Wears |
| Bulk solutions | Request a quote, Custom manufacturing, Order tracking |
| Company | About us, Factory, Our press, Contact, Terms & conditions, Privacy policy |

Do **not** carry over the old footer credit ("Powered by Maocular Tech Expert"). Website credit line: `OPEN`.

---

## 6. Where the mockup text was unreadable, and what we decided

| Mockup element | What it appears to say | Decision |
|----------------|------------------------|----------|
| Utility bar, left items | garbled | Footwear / PPE / Service Uniforms quick links |
| Hero subtext | garbled | Copy in §5.3 |
| Collection tile 1 | "…EAK PICKS" | **Peak Picks** (owner may rename) |
| Collection captions | garbled | "View collection" |
| Featured subtitle | garbled | Copy in §5.6 |
| Product names | garbled | Real products from §8 |
| Banner buttons | garbled | "Request a quote" / "Contact our team" |
| Facility titles | partly legible | §5.8 (two are unconfirmed) |
| App body | garbled | Live site's existing app copy |
| Footer columns | partly legible | §5.12 |
| Nav button | "BULK INQUIRY" or similar | **Bulk Inquiry** |

---

## 7. Information architecture and URLs

### 7.1 Routes
Keep every existing live URL working. New routes marked ★.

| Route | Notes |
|-------|-------|
| `/` | Homepage (§5) |
| `/shop` | All products, grid with filters |
| `/product-category/[...slug]` | Category listing; slugs exactly as in §7.2 |
| `/product/[slug]` | Product detail; slugs as in §8 |
| `/about-us` | About |
| `/contact` | Contact form + address + phone |
| `/order-tracking` | Order tracking form (stub) |
| `/blog` | "Our Press" listing; posts at `/blog/[slug]` |
| `/my-account` | Login / register / account |
| `/wishlist-4`, `/compare` | Live site has these. OPEN: keep or drop (see §14). If dropped, 301 to `/shop` |
| `/term-conditions`, `/privacy-policy` | Legal pages |
| ★ `/bulk-custom` | Quote / bulk inquiry form (supports `?product=<slug>`) |
| ★ `/factory` | Facilities, showroom, distribution |
| ★ `/new-arrivals` | Latest products |
| ★ `/collections/[slug]` | Curated collections (`peak-picks`, `top-sellers`) |
| ★ `/cart` | Cart page (drawer is primary) |
| ★ `/search?q=` | Search results |

**Redirects** (in `next.config`): old post URLs at the site root map to `/blog/[slug]` with 301, e.g. `/vp-osinbajo-visits-to-dlk-clothing-signature-limited` → `/blog/vp-osinbajo-visits-to-dlk-clothing-signature-limited`, and `/dlk-exhibiting-at-intra-africa-trade-fair` → `/blog/dlk-exhibiting-at-intra-africa-trade-fair`.

### 7.2 Category tree (slugs from the live site; keep them even where odd)

```
all-products
bags-2
  ladies-bags            (Ladies Fashion Bags)
  drawstring-bags        (Laptop and Conference Bags)
  luggage-bags           (Luggage Bags & Travel Bags)
  lunch-bags
  school-bags
  wallets                (Tools Bag)
  other-bags
footwear
  boots
    desert-boots         (Military Boots)
    safety-boots
    other-boots
  shoe-outsole
  shoes-2
    casual-households-footwear   (Casuals & Household Footwear)
    converse
    cover-shoes
    palms-sandals
    school-shoes
      children-shoes
    sneakers
garments
  school-uniforms
  sportswear
  service-uniforms
    paramilitary-uniforms
    security-uniform
  occupational-wears     (Safety & Occupational Wears)
  other-garment
gents-ladies-fashion
hotel-industry-wears
others                   (Other DLK Specials)
personal-protective-equipment-ppe
  coverall-vests
  medical-wears
face-mask
```

Live counts for reference: Bags 15, Boots 8, PPE 11, Service Uniforms 3, Shoes 29.

---

## 8. Seed products (from the live site; do not invent specs, sizes or prices)

All `priceNgn` values are empty (prices are gated and unknown). Category assignments are best guesses from the live page layout: mark `TODO(owner): verify`.

| Slug | Name | Category | Real details to use |
|------|------|----------|---------------------|
| `fluorescent-hi-visibility-zip-front-coverall-yellow-green` | Fluorescent Zip-Front Coverall | coverall-vests | Roomy fit worn over clothes; 360° visibility; seven pockets (two front, two hip, two chest, one rule-leg); four-needle band joins top and bottom, safety-stitch outseams, felled inseams; side vent openings |
| `safety-vest-reflective-vest-orange` | Safety Vest, Reflective (Orange) | coverall-vests | Reflective for day and night; made to customer choices |
| `fire-retardant-workwear-coverall` | Fire Retardant Workwear Coverall | coverall-vests | 100% cotton twill; 190 to 310 gsm; colour per requirement; logo embroidered or printed; sizes S to XXXL |
| `work-protectives-wear` | Work Protective Wear | personal-protective-equipment-ppe | none on file |
| `3-layer-beekeeping-jacket-bee-outfit-hat-ventilated-protectives-round-veil` | 3-Layer Beekeeping Jacket with Round Veil | personal-protective-equipment-ppe | ventilated, three layers |
| `disposable-hand-gloves-protect-your-hands-always` | Disposable Hand Gloves | personal-protective-equipment-ppe | none on file |
| `sterilized-disposable-mask` | Sterilized Disposable Mask (Blue) | face-mask | NAFDAC REG. NO: A3-100274 |
| `lab-coats` | Lab Coats | medical-wears | none on file |
| `hotel-security-guard-uniform-for-man` | Hotel Security Guard Uniform (Men) | security-uniform | none on file |
| `private-security-uniform-for-security-guard` | Private Security Guard Uniform | security-uniform | none on file |
| `immigration-sleeveless-v-neck-design` | Immigration Sleeveless V-Neck Sweater | paramilitary-uniforms | Customised for the NIS of Nigeria; V-neck, sleeveless; "IMMIGRATION" on the back, NIS logo embroidered on the front; 50% wool, 50% acrylic |
| `dlk-sneakers` | DLK Sneakers | sneakers | none on file |
| `ladies-slippers` | Ladies Slippers | palms-sandals | none on file |
| `adult-sandals` | Adult Sandals | palms-sandals | none on file |
| `men-palm` | Men's Palm Slippers | palms-sandals | none on file |
| `school-shoes-cortina-2` | School Shoes (Cortina) | school-shoes | none on file |
| `dlk-crocs-shoes-for-student-2023-edition` | DLK Crocs Easy Wear Rubber Shoes | school-shoes | Rubber, back strap, suction grip, anti-slip |
| `officer-shoes-wet-look` | Officer Shoes (Wet Look) | cover-shoes | none on file |
| `mens-leather-moccasin` | Men's Leather Moccasin | cover-shoes | none on file |
| `shoe-outsole-2` | Shoe Outsole | shoe-outsole | none on file |
| `affordable-ladies-bags` | Affordable Ladies Bags | ladies-bags | none on file |
| `affordable-ladies-bags-2` | Affordable Ladies Bags (2) | ladies-bags | none on file |
| `african-ladies-bags` | African Ladies Bags | ladies-bags | none on file |
| `dlk-steel-toe-safety-boot` | DLK Steel-Toe Safety Boot | safety-boots | **TBC: mockup-only product; confirm it exists and its real name** |
| `dlk-tactical-backpack` | DLK Tactical Backpack | wallets (Tools Bag) or other-bags | **TBC: mockup-only product; confirm it exists and its real name** |

Product data model (TypeScript):

```ts
type Product = {
  slug: string;
  name: string;
  categorySlugs: string[];          // leaf slugs from §7.2
  summary?: string;                 // 1 line
  details?: string[];               // bullet facts, only real ones
  regulatory?: string;              // e.g. NAFDAC number
  images: string[];                 // /images/products/<slug>-1.jpg ...
  priceNgn?: number;                // gated, usually undefined
  isNew?: boolean;
  collections?: ("peak-picks" | "top-sellers")[];
  unverified?: boolean;             // true for mockup-only products
};
```

---

## 9. Component inventory

`Container`, `Section`, `SectionTitle`, `Button`, `TextLink`, `ImagePlaceholder`, `Icon` (use `lucide-react`), `UtilityBar`, `Header`, `MegaMenu`, `MobileDrawer`, `SearchOverlay`, `CartDrawer`, `Footer`, `NewsletterForm`, `Hero`, `IconTile`, `CategoryIconRow`, `CollectionTile`, `ProductCard`, `ProductGrid`, `ManufacturingBanner`, `FacilityCard`, `AppBanner`, `CategoryTile`, `SupplyColumns`, `Breadcrumbs`, `FilterPanel`, `QuoteForm`, `ContactForm`.

Suggested structure:

```
src/
  app/                 routes (App Router)
  components/
    ui/                primitives
    layout/            header, footer, nav
    home/              homepage sections
    catalog/           cards, grid, filters
  data/                categories.ts, products.ts, collections.ts, press.ts, site.ts
  lib/                 product-service.ts, format.ts, seo.ts, auth.tsx (mock)
public/
  brand/               dlk-logo.svg, store badges
  images/              <slot-name>.jpg (see §10)
reference/             homepage-mockup.png
```

---

## 10. Image slots (all real photography to be supplied by DLK)

`ImagePlaceholder` renders a flat `--fog` (or `--ink-2` on dark) box with the slot name and target size, so nothing ever shows a broken image. When a file exists at `public/images/<slot>.jpg`, the real image is used.

| Slot | Size (px) | Subject |
|------|-----------|---------|
| `hero-main` | 2400×1100 | Workers in DLK uniforms/PPE on the factory floor, subjects on the right third |
| `icon-coverall`, `icon-boots`, `icon-vest`, `icon-security`, `icon-medical`, `icon-bag`, `icon-shoe`, `icon-mask` | 400×400 | Cut-out product on white/transparent |
| `col-peak-picks`, `col-top-sellers`, `col-industrial-ppe`, `col-service-uniforms` | 800×1000 | Collection photography |
| `mfg-floor`, `mfg-detail` | 900×700 | Sewing line; finishing / uniform on mannequin |
| `facility-factory`, `facility-showroom`, `facility-distribution` | 1200×750 | Factory exterior or floor; showroom; delivery truck |
| `app-screens` | 900×600 | Two real app screenshots |
| `tile-footwear`, `tile-ppe`, `tile-uniforms`, `tile-bags` | 1400×610 | Category photography |
| `products/<slug>-1` | 1000×1000 | Product on neutral background |

Brand assets needed in `public/brand/`: `dlk-logo.svg` (colour), `dlk-logo-light.svg` (for dark backgrounds), favicon set, official App Store and Google Play badges.

Format: serve through `next/image` (AVIF/WebP), `sizes` set on every image, hero `priority`, everything else lazy.

---

## 11. Behaviour rules

- **Price gating (mock in v1):** an `AuthProvider` with `isLoggedIn` toggled by the mock login form. All price UI reads from one `usePriceVisibility()` hook so the real auth can replace it later.
- **Search:** header search opens an overlay, typeahead over seed products and categories (client-side), Enter goes to `/search?q=`.
- **Cart:** drawer from the header; items held in client state (localStorage is fine in Next.js). No checkout in v1: "Proceed" shows a "Checkout coming soon, request a quote instead" state linking to `/bulk-custom`.
- **Quote form fields:** name, organisation, email, phone (+234 default), product category (select), quantity (number), customisation (logo embroidery / logo print / colours / sizes, multi-select), delivery state, message, optional logo upload. Validate on client and server. v1 submit handler is a server action that validates and logs, then returns success. Real delivery (email or WhatsApp) is Phase 10.
- **Forms:** labelled inputs, inline errors that say what to fix, disabled state while submitting, success state that confirms what happens next.
- **Empty states** (no results, empty cart) tell the user what to do next with a link.

---

## 12. Quality requirements (non-negotiable)

- **SEO:** Metadata API per route (unique title and description), canonical URLs, Open Graph images, `sitemap.xml`, `robots.txt`, JSON-LD (`Organization` on all pages, `Product` on product pages, `BreadcrumbList` on category/product pages). One `h1` per page. Server-render everything content-bearing.
- **Performance (mobile, throttled):** Lighthouse performance ≥ 90, LCP < 2.5s, CLS < 0.1. No client-side JS on sections that don't need it (hero, banners, tiles are server components). Mega menu, drawer, search, cart are the only client islands on the homepage.
- **Accessibility:** WCAG 2.2 AA. Skip link, landmarks, keyboard-operable mega menu and drawers, visible focus, ≥ 44px touch targets, descriptive `alt` (empty `alt=""` for decorative), contrast per §4.2, reduced-motion respected.
- **Responsive:** no horizontal page scroll at 320px. Verified at 390 / 768 / 1024 / 1440.
- **Code:** TypeScript strict, ESLint clean, no `any` without a comment, no hard-coded colours, no inline styles except dynamic values, components under ~150 lines (split otherwise).
- **Security:** no secrets in the repo; `.env.example` lists variables; external links use `rel="noopener noreferrer"`.

---

## 13. Out of scope for v1 (do not build unless asked)

Real payment/checkout, real WooCommerce integration, real authentication, CMS, multi-language, dark-mode toggle, chat widgets, WhatsApp floating button, discount/deals logic, product reviews, social feeds, analytics (add only a placeholder `Analytics` component).

---

## 14. Open questions for the owner (ask before building the dependent part)

1. **Backend:** keep WooCommerce as the product/orders backend (headless), or move to a new backend? (D9)
2. **Hosting and cut-over:** where will it be hosted, and is there a staging subdomain? (D8)
3. **Showroom:** does an Abuja showroom exist? Address and opening hours?
4. **Distribution:** is "nationwide" accurate? Which states are covered?
5. **Certifications:** any real certifications or standards to state (ISO, SON, EN)?
6. **Email address** for the footer, contact page and quote-form notifications.
7. **Mockup-only products:** do the Steel-Toe Safety Boot and Tactical Backpack exist, and what are their real names?
8. **Wishlist and compare:** keep (as on the live site) or drop?
9. **Peak Picks and Top Sellers:** which products belong in each?
10. **Newsletter:** which service receives sign-ups?
11. **Social links** to show in the footer, if any.
12. **Website credit line** in the footer, if any.
13. **Real photos, logo SVG and app screenshots** (§10): who supplies them and when?
