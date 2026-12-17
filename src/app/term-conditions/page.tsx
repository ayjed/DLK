import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = pageMetadata(
  "Terms & Conditions | DLK Clothing Signatures",
  "Terms and conditions for DLK Clothing Signatures Limited.",
  "/term-conditions",
);

export default function TermsConditionsPage() {
  return (
    <main>
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Terms & Conditions" },
            ]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            Terms &amp; conditions
          </h1>
          <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-ink">
            {SITE_INFO.legalName} (a division of {SITE_INFO.divisionOf}),{" "}
            {SITE_INFO.address}
          </p>
          <div className="mt-8 max-w-[70ch] space-y-6 text-sm leading-relaxed">
            <section>
              <h2 className="font-semibold">Using this catalogue</h2>
              <p>The website lets you browse products and request a quote. A listing, saved item or request does not place an order or reserve stock. Contact DLK to confirm the exact model, size, colour, specification or applicable standard before ordering.</p>
            </section>
            <section>
              <h2 className="font-semibold">Quotes and order confirmation</h2>
              <p>Review the written quote or order confirmation for quantities, specifications, customisation, price, taxes, delivery charges, payment instructions and estimated lead time. For custom work, check artwork, sizes and colours before approval. Keep your quote and confirmation for reference.</p>
            </section>
            <section>
              <h2 className="font-semibold">Delivery, returns and concerns</h2>
              <p>Delivery arrangements and any order-specific cancellation or return conditions are communicated before acceptance. If your order arrives damaged, incomplete or different from what was agreed, contact us with your order reference and details so we can investigate and explain your options. Your mandatory rights and remedies under applicable consumer law remain in force, including where goods are customised.</p>
            </section>
            <section>
              <h2 className="font-semibold">Product suitability</h2>
              <p>Choose protective products for the intended task and conditions. Request the relevant product documentation where a particular standard or certification is required and follow the manufacturer’s instructions for use, fitting and care.</p>
            </section>
            <section>
              <h2 className="font-semibold">Contact and applicable law</h2>
              <p>These website terms are governed by Nigerian law, subject to mandatory rights that apply to you. For quotes, order questions or complaints, email <a className="underline" href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a> or call <a className="underline" href={`tel:${SITE_INFO.phone.replaceAll(" ", "")}`}>{SITE_INFO.phone}</a>.</p>
            </section>
          </div>
        </Container>
      </Section>
    </main>
  );
}
