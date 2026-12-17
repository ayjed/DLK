import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SITE_INFO } from "@/data/site";

export function UtilityBar() {
  return (
    <div className="hidden bg-[#171512] text-[11px] tracking-[0.06em] text-[#e6d8c7] md:block">
      <Container className="flex h-8 items-center justify-between">
        <span>Made in Abuja, Nigeria</span>
        <div className="flex items-center gap-5">
          <a href={`tel:${SITE_INFO.phone.replaceAll(" ", "")}`} className="hover:text-white focus-visible:outline-2 focus-visible:outline-brand-on-dark">{SITE_INFO.phone}</a>
          <Link href="/contact" className="hover:text-white focus-visible:outline-2 focus-visible:outline-brand-on-dark">Contact us</Link>
        </div>
      </Container>
    </div>
  );
}
