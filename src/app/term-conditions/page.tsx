import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | DLK Clothing Signatures",
  description: "Terms and conditions for DLK Clothing Signatures Limited.",
  alternates: { canonical: "/term-conditions" },
};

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
          <p className="mt-4 max-w-[65ch] border border-line bg-fog p-4 text-xs text-mute">
            TODO(owner): provide approved Terms &amp; Conditions text before
            launch.
          </p>
        </Container>
      </Section>
    </main>
  );
}
