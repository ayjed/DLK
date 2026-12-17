import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = pageMetadata(
  "About Us | DLK Clothing Signatures",
  SITE_INFO.description,
  "/about-us",
);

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
            A Nigerian-registered division of {SITE_INFO.divisionOf}, manufacturing
            garments, protective equipment, footwear and shoe outsoles in Lugbe, Abuja.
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
              <section>
                <h2 className="font-display text-lg font-bold">Uniforms and apparel</h2>
                <p>DLK makes uniforms for military, police, immigration and private security services, as well as workwear for construction, healthcare, hospitality, housekeeping, salons and spas. Its clothing range also includes school and corporate uniforms, sportswear, traditional clothing, costumes and graduation gowns.</p>
              </section>
              <section>
                <h2 className="font-display text-lg font-bold">Footwear and equipment</h2>
                <p>The range spans jungle, desert, rain and safety boots, school and closed shoes, sneakers, slippers and sandals. DLK also supplies bags and protective equipment, and makes rubber and PVC shoe outsoles.</p>
              </section>
              <section>
                <h2 className="font-display text-lg font-bold">Garment branding</h2>
                <p>Custom options include computerised embroidery, garment printing, woven labels, name tags and badges.</p>
              </section>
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
