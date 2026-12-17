import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TextLink } from "@/components/ui/TextLink";
import { ProductCard } from "@/components/catalog/ProductCard";
import { productService } from "@/lib/product-service";
import type { Product } from "@/lib/types";

const FEATURED_SLUGS = [
  "dlk-steel-toe-safety-boot",
  "fluorescent-hi-visibility-zip-front-coverall-yellow-green",
  "safety-vest-reflective-vest-orange",
  "dlk-tactical-backpack",
];

export async function FeaturedProducts() {
  const results = await Promise.all(
    FEATURED_SLUGS.map((slug) => productService.getProduct(slug))
  );
  const products = results.filter((p): p is Product => Boolean(p));

  return (
    <Section variant="light" className="pt-0 md:pt-0">
      <Container>
        <SectionTitle
          title="Featured products"
          subtitle="Built for demanding industrial and service work."
          action={
            <TextLink
              href="/shop"
              className="text-xs font-semibold uppercase tracking-[0.12em]"
            >
              View all products
            </TextLink>
          }
        />
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
