import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { productService } from "@/lib/product-service";

export const metadata: Metadata = pageMetadata(
  "New Arrivals | DLK Clothing Signatures",
  "Latest garments, PPE, and footwear from DLK Clothing Signatures Limited.",
  "/new-arrivals", undefined, false,
);

export default async function NewArrivalsPage() {
  const allProducts = await productService.getProducts();
  const newArrivals = allProducts.filter((p) => p.isNew);
  const displayProducts =
    newArrivals.length > 0 ? newArrivals : allProducts.slice(0, 8);

  return (
    <main>
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "New Arrivals" }]}
          />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            New arrivals
          </h1>
          <p className="mt-2 max-w-[65ch] text-base text-mute">
            Latest releases from our Lugbe, Abuja factory floor.
          </p>
          <div className="mt-8">
            <ProductGrid products={displayProducts} showFilters={false} />
          </div>
        </Container>
      </Section>
    </main>
  );
}
