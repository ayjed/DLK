import { pageMetadata, buildCollectionJsonLd, serializeJsonLd } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { productService } from "@/lib/product-service";

export const metadata: Metadata = pageMetadata(
  "Shop All Products | DLK Clothing Signatures",
  "Browse PPE, service uniforms, footwear, shoe outsoles, and bags manufactured by DLK Clothing Signatures in Lugbe, Abuja.",
  "/shop",
);

export default async function ShopPage() {
  const [products, categories] = await Promise.all([
    productService.getProducts(),
    productService.getCategoryTree(),
  ]);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildCollectionJsonLd("DLK product catalogue", "/shop", products)) }} />
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Shop" }]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            All products
          </h1>
          <p className="mt-2 max-w-[65ch] text-base text-mute">
            Factory-direct PPE, uniforms, footwear and bags. Request a quote for current pricing and availability.
          </p>
          <div className="mt-8">
            <ProductGrid products={products} categories={categories} />
          </div>
          <details className="mt-12 border-t border-line py-5">
            <summary className="cursor-pointer font-semibold">Browse the full product index</summary>
            <ul className="mt-4 grid gap-3 text-sm md:grid-cols-3">
              {products.map(product => (
                <li key={product.slug}>
                  <Link className="underline-offset-4 hover:underline" href={`/product/${product.slug}`}>{product.name}</Link>
                </li>
              ))}
            </ul>
          </details>
        </Container>
      </Section>
    </main>
  );
}
