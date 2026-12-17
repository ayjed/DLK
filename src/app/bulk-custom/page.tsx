import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SITE_INFO } from "@/data/site";
import { productService } from "@/lib/product-service";

export const metadata: Metadata = {
  title: "Bulk & Custom Quote | DLK Clothing Signatures",
  description:
    "Request a bulk or custom manufacturing quote from DLK Clothing Signatures Limited in Lugbe, Abuja.",
  alternates: { canonical: "/bulk-custom" },
};

type BulkCustomPageProps = {
  searchParams: Promise<{ product?: string }>;
};

async function QuoteContactLinks({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product: productSlug } = await searchParams;
  const product = typeof productSlug === "string" ? await productService.getProduct(productSlug) : undefined;
  const subject = product ? `Quote request for ${product.name}` : "Bulk or custom quote request";
  const body = [product && `Product: ${product.name}`, "Quantity: ", "Sizes and colours: ", "Customisation: ", "Delivery location: "].filter(Boolean).join("\n");

  return (
    <div className="flex flex-wrap gap-3">
      <Button href={`mailto:${SITE_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>Email your quote request</Button>
      <Button href={`tel:${SITE_INFO.phone.replaceAll(" ", "")}`} variant="outline-dark">Call DLK</Button>
    </div>
  );
}

export default function BulkCustomPage({ searchParams }: BulkCustomPageProps) {
  return (
    <main>
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Bulk & Custom" }]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            Request a bulk or custom quote
          </h1>
          <p className="mt-3 max-w-[65ch] text-base leading-[1.6] text-mute">
            Tell us the products and quantities you need, any customisation,
            and where the order should be delivered.
          </p>

          <div className="mt-8 max-w-3xl">
            <Suspense
              fallback={
                <p className="text-sm text-mute">Loading quote contact details…</p>
              }
            >
              <QuoteContactLinks searchParams={searchParams} />
            </Suspense>
          </div>
        </Container>
      </Section>
    </main>
  );
}
