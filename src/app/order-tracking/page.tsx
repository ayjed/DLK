import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { OrderTrackingForm } from "@/components/forms/OrderTrackingForm";

export const metadata: Metadata = {
  title: "Order Tracking | DLK Clothing Signatures",
  description:
    "Track an order or quote reference with DLK Clothing Signatures Limited.",
  alternates: { canonical: "/order-tracking" },
};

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
            Enter your order or quote ID and billing email to check status.
          </p>
          <div className="mt-8">
            <OrderTrackingForm />
          </div>
        </Container>
      </Section>
    </main>
  );
}
