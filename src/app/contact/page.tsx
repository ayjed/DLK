import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us | DLK Clothing Signatures",
  description:
    "Contact DLK Clothing Signatures Limited in Lugbe, Abuja for factory-direct orders and enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            Contact us
          </h1>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <ContactForm />
            </div>

            <div className="space-y-6">
              <div className="border border-line bg-fog p-6">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
                  Factory address
                </h2>
                <address className="mt-2 space-y-2 text-sm not-italic leading-relaxed text-ink">
                  <p>{SITE_INFO.address}</p>
                  <p>
                    <a
                      href="tel:+2347039863757"
                      className="underline underline-offset-4 hover:text-mute"
                    >
                      {SITE_INFO.phone}
                    </a>
                  </p>
                  {SITE_INFO.email ? (
                    <p>
                      <a
                        href={`mailto:${SITE_INFO.email}`}
                        className="underline underline-offset-4 hover:text-mute"
                      >
                        {SITE_INFO.email}
                      </a>
                    </p>
                  ) : null}
                </address>
              </div>

              <div className="aspect-[16/10] border border-line bg-fog">
                <ImagePlaceholder
                  slot="map-lugbe"
                  width={1200}
                  height={750}
                  label="Map placeholder for Sabon Lugbe, Airport Road, Abuja"
                  className="border-0"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
