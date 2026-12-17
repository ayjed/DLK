import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { QuoteForm } from "@/components/forms/QuoteForm";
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

async function BulkCustomFormLoader({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product: productSlug } = await searchParams;
  const [categories, product] = await Promise.all([
    productService.getCategoryTree(),
    productSlug ? productService.getProduct(productSlug) : undefined,
  ]);

  return (
    <QuoteForm
      categories={categories}
      initialProductSlug={product?.slug}
      initialProductName={product?.name}
    />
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
            Every order is manufactured at our factory in Lugbe, Abuja. Send us
            your quantities, customisation requirements and delivery state.
          </p>

          <div className="mt-8 max-w-3xl">
            <Suspense
              fallback={
                <p className="text-sm text-mute">Loading quote form...</p>
              }
            >
              <BulkCustomFormLoader searchParams={searchParams} />
            </Suspense>
          </div>
        </Container>
      </Section>
    </main>
  );
}
