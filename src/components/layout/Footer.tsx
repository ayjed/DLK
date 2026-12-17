import { FooterLink } from "@/components/layout/FooterLink";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SITE_INFO } from "@/data/site";

const CONTACT_EMAIL = SITE_INFO.email;

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="mt-auto bg-ink text-paper">
      <Container className="py-12 md:py-16">
        <div className="flex flex-col justify-between gap-8 border-b border-line-dark pb-10 md:flex-row md:items-end">
          <div>
            <FooterLink
              href="/"
              className="inline-flex items-center gap-3 font-display text-xl font-extrabold uppercase tracking-[0.06em] text-paper focus-visible:outline-2 focus-visible:outline-brand"
            >
              <Image src="/images/dlk-logo.webp" alt="DLK" width={48} height={48} />
              Clothing Signatures
            </FooterLink>
            <p className="mt-2 max-w-md text-sm text-mute-dark">
              Garment, PPE, shoe and outsole manufacturing in Lugbe, Abuja.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute-dark">
              The factory
            </h3>
            <address className="mt-3 space-y-2 text-sm not-italic leading-relaxed text-paper">
              <p>
                Plot A345, Emeka Nwafor Street, Near Setraco Quarters, Aco Amac
                Estate, Sabon Lugbe, Airport Road, Abuja.
              </p>
              <p>
                <a
                  href="tel:+2347039863757"
                  className="underline underline-offset-4 hover:text-mute-dark focus-visible:outline-2 focus-visible:outline-brand"
                >
                  +234 703 986 3757
                </a>
              </p>
              {CONTACT_EMAIL ? (
                <p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="underline underline-offset-4 hover:text-mute-dark focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </p>
              ) : null}
            </address>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute-dark">
              Categories
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <FooterLink href="/product-category/footwear" className="hover:text-mute-dark">
                  Footwear &amp; Boots
                </FooterLink>
              </li>
              <li>
                <FooterLink
                  href="/product-category/personal-protective-equipment-ppe"
                  className="hover:text-mute-dark"
                >
                  PPE
                </FooterLink>
              </li>
              <li>
                <FooterLink
                  href="/product-category/garments/service-uniforms"
                  className="hover:text-mute-dark"
                >
                  Service Uniforms
                </FooterLink>
              </li>
              <li>
                <FooterLink
                  href="/product-category/garments/school-uniforms"
                  className="hover:text-mute-dark"
                >
                  School Uniforms
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/product-category/bags-2" className="hover:text-mute-dark">
                  Bags
                </FooterLink>
              </li>
              <li>
                <FooterLink
                  href="/product-category/hotel-industry-wears"
                  className="hover:text-mute-dark"
                >
                  Hotel Industry Wears
                </FooterLink>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute-dark">
              Bulk solutions
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <FooterLink href="/bulk-custom" className="hover:text-mute-dark">
                  Request a quote
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/bulk-custom" className="hover:text-mute-dark">
                  Custom manufacturing
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/order-tracking" className="hover:text-mute-dark">
                  Order tracking
                </FooterLink>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute-dark">
              Company
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <FooterLink href="/about-us" className="hover:text-mute-dark">
                  About us
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/factory" className="hover:text-mute-dark">
                  Factory
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/blog" className="hover:text-mute-dark">
                  Our press
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/contact" className="hover:text-mute-dark">
                  Contact
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/term-conditions" className="hover:text-mute-dark">
                  Terms &amp; conditions
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/privacy-policy" className="hover:text-mute-dark">
                  Privacy policy
                </FooterLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-line-dark pt-6 text-xs text-mute-dark">
          © {year} DLK Clothing Signatures Ltd. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
