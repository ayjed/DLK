import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { AccountClient } from "@/components/forms/AccountClient";

export const metadata: Metadata = {
  title: "My Account | DLK Clothing Signatures",
  description:
    "Sign in or register to view trade pricing and manage enquiries with DLK Clothing Signatures Limited.",
  alternates: { canonical: "/my-account" },
};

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
            Sign in to unlock price visibility across the catalogue.
          </p>
          <div className="mt-8">
            <AccountClient />
          </div>
        </Container>
      </Section>
    </main>
  );
}
