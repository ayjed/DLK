import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/ContactForm";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { SITE_INFO, SUPPORT_CONTACTS } from "@/data/site";

export const metadata: Metadata = pageMetadata(
  "Contact Us | DLK Clothing Signatures",
  "Contact DLK Clothing Signatures Limited in Lugbe, Abuja for factory-direct orders and enquiries.",
  "/contact"
);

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
              <h2 className="mb-5 font-display text-xl font-bold">
                Send an enquiry
              </h2>
              <ContactForm />
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold">
                  Speak with DLK
                </h2>
                <p className="mt-3 text-sm text-mute">
                  For product enquiries, custom orders or help with an existing
                  order, call or email our Abuja team.
                </p>
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {SUPPORT_CONTACTS.map(({ name, phone }) => (
                    <li
                      key={name}
                      className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                    >
                      <span className="font-semibold">{name}</span>
                      <a
                        href={`tel:${phone.replaceAll(" ", "")}`}
                        className="underline underline-offset-4"
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <Button href={`mailto:${SITE_INFO.email}`}>Email DLK</Button>{" "}
                  <Button
                    href="https://wa.me/2347039863757"
                    variant="outline-dark"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Precious
                  </Button>
                </div>
              </div>
              <div className="border border-line bg-fog p-6">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
                  Factory address
                </h2>
                <address className="mt-2 space-y-2 text-sm not-italic leading-relaxed text-ink">
                  <p>{SITE_INFO.address}</p>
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

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE_INFO.address)}`}
                className="inline-block text-sm font-semibold underline underline-offset-4"
              >
                Get directions
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
