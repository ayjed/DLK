import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { QuoteForm } from "@/components/forms/QuoteForm";

import { productService } from "@/lib/product-service";

export const metadata: Metadata = pageMetadata(
  "Bulk & Custom Quote | DLK Clothing Signatures",
  "Request a bulk or custom manufacturing quote from DLK Clothing Signatures Limited in Lugbe, Abuja.",
  "/bulk-custom"
);

type BulkCustomPageProps = {
  searchParams: Promise<{ product?: string; cart?: string }>;
};

async function QuoteRequest({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; cart?: string }>;
}) {
  const { product: productSlug, cart } = await searchParams;
  const product =
    typeof productSlug === "string"
      ? await productService.getProduct(productSlug)
      : undefined;
  const categories = await productService.getCategoryTree();
  return (
    <QuoteForm
      categories={categories}
      initialProductSlug={product?.slug}
      initialProductName={product?.name}
      fromCart={cart === "1"}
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
            Tell us the products and quantities you need, any customisation, and
            where the order should be delivered.
          </p>

          <div className="mt-8 max-w-3xl">
            <Suspense
              fallback={
                <p className="text-sm text-mute">Loading quote form…</p>
              }
            >
              <QuoteRequest searchParams={searchParams} />
            </Suspense>
          </div>
          <section
            className="mt-12 max-w-3xl space-y-5 border-t border-line pt-8"
            aria-labelledby="quote-questions"
          >
            <h2 id="quote-questions" className="font-display text-xl font-bold">
              Questions about bulk and custom orders
            </h2>
            <div>
              <h3 className="font-semibold">Where is DLK based?</h3>
              <p className="mt-1 text-sm text-mute">
                DLK operates its manufacturing facility in Lugbe, Abuja,
                Nigeria.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">
                Can I order branded uniforms and workwear?
              </h3>
              <p className="mt-1 text-sm text-mute">
                Yes. Tell the team your preferred sizes, colours and quantities,
                and whether you need embroidery or printing.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">
                How do I get a price and delivery estimate?
              </h3>
              <p className="mt-1 text-sm text-mute">
                Send your product list, quantities, customisation requirements
                and delivery location to DLK. The team can confirm pricing,
                availability and lead times for your request.
              </p>
            </div>
          </section>
        </Container>
      </Section>
    </main>
  );
}
