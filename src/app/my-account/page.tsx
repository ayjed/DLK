import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = pageMetadata(
  "My Account | DLK Clothing Signatures",
  "Contact DLK Clothing Signatures Limited for account and trade pricing enquiries.",
  "/my-account", undefined, false,
);

export default function MyAccountPage() {
  return (
    <main>
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "My Account" }]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            My account
          </h1>
          <p className="mt-2 max-w-[65ch] text-base text-mute">
            Contact DLK for trade pricing, account support or help with an existing order.
          </p>
          <div className="mt-8">
            <Button href="/contact">Contact account support</Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
