import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function UtilityBar() {
  return (
    <div className="hidden h-8 border-b border-line bg-fog text-[11px] font-medium uppercase tracking-[0.1em] text-mute md:block">
      <Container className="flex h-full items-center justify-between">
        <div className="flex items-center gap-5">
          <Link
            href="/product-category/footwear"
            className="transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
          >
            Footwear
          </Link>
          <Link
            href="/product-category/personal-protective-equipment-ppe"
            className="transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
          >
            PPE
          </Link>
          <Link
            href="/product-category/garments/service-uniforms"
            className="transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
          >
            Service Uniforms
          </Link>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="tel:+2347039863757"
            className="transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
          >
            +234 703 986 3757
          </a>
          <Link
            href="/contact"
            className="transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
          >
            Contact us
          </Link>
          <span className="text-ink">Factory direct, Lugbe, Abuja</span>
        </div>
      </Container>
    </div>
  );
}
