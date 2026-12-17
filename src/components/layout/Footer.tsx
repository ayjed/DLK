import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { NewsletterForm } from "@/components/layout/NewsletterForm";

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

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
            <Link
              href="/"
              className="inline-block font-display text-xl font-extrabold uppercase tracking-[0.06em] text-paper focus-visible:outline-2 focus-visible:outline-brand"
            >
              <span className="text-brand-on-dark">DLK</span> Clothing Signatures
            </Link>
            <p className="mt-2 max-w-md text-sm text-mute-dark">
              Garment, PPE, shoe and outsole manufacturing in Lugbe, Abuja.
            </p>
          </div>
          <NewsletterForm />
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
                <Link href="/product-category/footwear" className="hover:text-mute-dark">
                  Footwear &amp; Boots
                </Link>
              </li>
              <li>
                <Link
                  href="/product-category/personal-protective-equipment-ppe"
                  className="hover:text-mute-dark"
                >
                  PPE
                </Link>
              </li>
              <li>
                <Link
                  href="/product-category/garments/service-uniforms"
                  className="hover:text-mute-dark"
                >
                  Service Uniforms
                </Link>
              </li>
              <li>
                <Link
                  href="/product-category/garments/school-uniforms"
                  className="hover:text-mute-dark"
                >
                  School Uniforms
                </Link>
              </li>
              <li>
                <Link href="/product-category/bags-2" className="hover:text-mute-dark">
                  Bags
                </Link>
              </li>
              <li>
                <Link
                  href="/product-category/hotel-industry-wears"
                  className="hover:text-mute-dark"
                >
                  Hotel Industry Wears
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute-dark">
              Bulk solutions
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/bulk-custom" className="hover:text-mute-dark">
                  Request a quote
                </Link>
              </li>
              <li>
                <Link href="/bulk-custom" className="hover:text-mute-dark">
                  Custom manufacturing
                </Link>
              </li>
              <li>
                <Link href="/order-tracking" className="hover:text-mute-dark">
                  Order tracking
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute-dark">
              Company
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about-us" className="hover:text-mute-dark">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/factory" className="hover:text-mute-dark">
                  Factory
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-mute-dark">
                  Our press
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-mute-dark">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/term-conditions" className="hover:text-mute-dark">
                  Terms &amp; conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-mute-dark">
                  Privacy policy
                </Link>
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
