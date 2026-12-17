import Image from "next/image";
import { FooterLink } from "@/components/layout/FooterLink";
import { Container } from "@/components/ui/Container";
import { SITE_INFO } from "@/data/site";

const groups = [
  {
    title: "Catalogue",
    links: [
      { href: "/shop", label: "All products" },
      { href: "/product-category/footwear", label: "Footwear & boots" },
      { href: "/product-category/personal-protective-equipment-ppe", label: "Safety & PPE" },
      { href: "/product-category/garments/service-uniforms", label: "Service uniforms" },
      { href: "/product-category/garments/school-uniforms", label: "School uniforms" },
      { href: "/product-category/bags-2", label: "Bags" },
      { href: "/product-category/hotel-industry-wears", label: "Hospitality workwear" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about-us", label: "About DLK" },
      { href: "/factory", label: "Our factory" },
      { href: "/blog", label: "Press" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Orders",
    links: [
      { href: "/bulk-custom", label: "Bulk & custom enquiries" },
      { href: "/order-tracking", label: "Order tracking" },
    ],
  },
];

const footerLinkStyle = "text-[#d8cec0] underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-[#ffd9ad]";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="mt-auto bg-[#171512] text-[#fcf7ef]">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-10 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <FooterLink href="/" className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#ffd9ad]">
              <Image src="/images/dlk-logo-transparent.webp" alt="DLK" width={50} height={50} />
              <span className="font-display text-lg font-bold">Clothing Signatures</span>
            </FooterLink>
            <address className="mt-5 max-w-[29ch] space-y-2 text-sm not-italic leading-relaxed text-[#d8cec0]">
              <p>{SITE_INFO.address}</p>
              <p>
                <a href={`tel:${SITE_INFO.phone.replaceAll(" ", "")}`} className={footerLinkStyle}>
                  {SITE_INFO.phone}
                </a>
              </p>
              {SITE_INFO.email && (
                <p><a href={`mailto:${SITE_INFO.email}`} className={footerLinkStyle}>{SITE_INFO.email}</a></p>
              )}
            </address>
          </div>
          {groups.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="border-b border-white/15 pb-2 text-sm font-semibold">{title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {links.map(({ href, label }) => (
                  <li key={href}><FooterLink href={href} className={footerLinkStyle}>{label}</FooterLink></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#d8cec0]">
          <p>© {year} DLK Clothing Signatures Limited.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <FooterLink href="/privacy-policy" className={footerLinkStyle}>Privacy policy</FooterLink>
            <FooterLink href="/term-conditions" className={footerLinkStyle}>Terms &amp; conditions</FooterLink>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
