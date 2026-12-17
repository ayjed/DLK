# DLK Clothing Signatures — Website Redesign

Factory-direct industrial supplier website for **DLK Clothing Signatures Limited** (Lugbe, Abuja).

## Stack

- Next.js (App Router)
- TypeScript (strict)
- Tailwind CSS
- `next/font/google` (Archivo + IBM Plex Sans)

## Getting Started

1. Create `.env.local` and set deployment values as needed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run format` — Format codebase with Prettier
- `npm test` — Run catalogue and search metadata tests

## Search launch configuration

- Set `NEXT_PUBLIC_SITE_URL=https://dlk.com.ng` for the production build. Set `NEXT_PUBLIC_SEARCH_INDEXING=disabled` for a staging build, and protect private previews at the hosting layer. Rebuild with indexing enabled for launch.
- Set `NEXT_PUBLIC_CONTACT_EMAIL` if the approved inbox differs from DLK’s published contact address.
- Check the deployed `/robots.txt`, `/sitemap.xml`, `/feed.xml`, canonical URLs, social previews, and JSON-LD against the final HTTPS hostname. Submit the sitemap in Google Search Console and Bing Webmaster Tools.
- Confirm the Google Business Profile, correct company name, address, phone, map location and business hours with DLK. Verify domain ownership before requesting indexing.
- Validate historic URLs against the existing WordPress site and establish a redirect for each changed URL before domain cutover. Configure CDN/TLS, origin protection, uptime monitoring, and cache invalidation for catalogue changes.
- Check Core Web Vitals, accessibility, mobile navigation, and enquiry delivery after deploying to the production-equivalent host.
- The English Nigerian market uses `en-NG`. Add translated pages and reciprocal hreflang only after real language or regional alternatives exist.
- The catalogue uses enquiries for purchases. Confirm prices, stock, condition, identifiers, shipping and returns before enabling merchant listings or submitting a shopping feed. The RSS feed syndicates the two existing press posts.
- Review product specifications for generic listings and check the third-party search/AI provider crawler policies, indexing and citation visibility after launch. No placement or ranking is guaranteed.
