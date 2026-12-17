import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = pageMetadata(
  "Order Tracking | DLK Clothing Signatures",
  "Track an order or quote reference with DLK Clothing Signatures Limited.",
  "/order-tracking", undefined, false,
);

export default function OrderTrackingPage() {
  return (
    <main>
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Order Tracking" }]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            Order tracking
          </h1>
          <p className="mt-2 max-w-[65ch] text-base text-mute">
            Contact DLK for an order update. Have your order or quote reference ready.
          </p>
          <div className="mt-8">
            <Button href="/contact">Contact order support</Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
