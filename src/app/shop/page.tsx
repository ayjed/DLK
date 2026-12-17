import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { productService } from "@/lib/product-service";

export const metadata: Metadata = {
  title: "Shop All Products | DLK Clothing Signatures",
  description:
    "Browse PPE, service uniforms, footwear, shoe outsoles, and bags manufactured by DLK Clothing Signatures in Lugbe, Abuja.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const [products, categories] = await Promise.all([
    productService.getProducts(),
    productService.getCategoryTree(),
  ]);

  return (
    <main>
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Shop" }]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            All products
          </h1>
          <p className="mt-2 max-w-[65ch] text-base text-mute">
            Factory-direct PPE, uniforms, footwear and bags. Log in to view
            prices or request a bulk quote.
          </p>
          <div className="mt-8">
            <ProductGrid products={products} categories={categories} />
          </div>
        </Container>
      </Section>
    </main>
  );
}
