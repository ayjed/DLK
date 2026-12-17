import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Factory & Facilities | DLK Clothing Signatures",
  description:
    "Garment, PPE, footwear and outsole production at our factory in Lugbe, Abuja.",
  alternates: { canonical: "/factory" },
};

export default function FactoryPage() {
  const showUnconfirmed = process.env.NEXT_PUBLIC_SHOW_UNCONFIRMED === "true";

  return (
    <main>
      <Section variant="light" id="factory">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Factory" }]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            Lugbe factory, Abuja
          </h1>
          <p className="mt-3 max-w-[65ch] text-base leading-[1.6] text-mute">
            Garment, PPE, footwear and outsole production under one roof at{" "}
            {SITE_INFO.address}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="aspect-[16/10] border border-line bg-fog">
              <ImagePlaceholder
                slot="facility-factory"
                width={1200}
                height={750}
                className="border-0"
              />
            </div>
            <div className="aspect-[9/7] border border-line bg-fog">
              <ImagePlaceholder
                slot="mfg-floor"
                width={900}
                height={700}
                className="border-0"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/bulk-custom" variant="dark">
              Request a quote
            </Button>
            <Button href="/contact" variant="outline-dark">
              Contact our team
            </Button>
          </div>
        </Container>
      </Section>

      {showUnconfirmed ? (
        <Section variant="fog" className="border-t border-line">
          <Container className="space-y-10">
            <div id="showroom">
              <h2 className="font-display text-lg font-bold uppercase tracking-[0.08em]">
                Abuja Showroom
              </h2>
              <p className="mt-2 text-sm text-mute">
                TODO(owner): confirm Abuja showroom exists, address and opening
                hours.
              </p>
            </div>
            <div id="distribution" className="border-t border-line pt-8">
              <h2 className="font-display text-lg font-bold uppercase tracking-[0.08em]">
                Distribution
              </h2>
              <p className="mt-2 text-sm text-mute">
                TODO(owner): confirm delivery coverage and states served before
                using &ldquo;nationwide&rdquo;.
              </p>
            </div>
          </Container>
        </Section>
      ) : null}
    </main>
  );
}
