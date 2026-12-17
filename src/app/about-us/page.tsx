import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us | DLK Clothing Signatures",
  description: SITE_INFO.description,
  alternates: { canonical: "/about-us" },
};

export default function AboutUsPage() {
  return (
    <main>
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "About us" }]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            {SITE_INFO.legalName}
          </h1>
          <p className="mt-3 max-w-[65ch] text-base leading-[1.6] text-mute">
            A division of {SITE_INFO.divisionOf}. {SITE_INFO.description}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="aspect-[16/10] w-full border border-line bg-fog">
              <ImagePlaceholder
                slot="facility-factory"
                width={1200}
                height={750}
                className="border-0"
              />
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-ink">
              <p>
                DLK manufactures garments, personal protective equipment (PPE),
                footwear (including shoe outsoles) and bags at its factories in
                Lugbe, Abuja.
              </p>
              <p>
                Regulatory record on file: Sterilized Disposable Mask (Blue),
                NAFDAC REG. NO: A3-100274.
              </p>
              <p className="border border-line bg-fog p-4 text-xs text-mute">
                TODO(owner): confirm company history, production capacity, and
                any ISO, SON or EN certifications before publishing additional
                claims.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button href="/bulk-custom" variant="dark">
                  Request a quote
                </Button>
                <Button href="/factory" variant="outline-dark">
                  Explore our factory
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
