import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TextLink } from "@/components/ui/TextLink";
import { ProductCard } from "@/components/catalog/ProductCard";
import { productService } from "@/lib/product-service";
import type { Product } from "@/lib/types";

const FEATURED_SLUGS = [
  "rain-boot",
  "safety-rainboot",
  "fluorescent-hi-visibility-zip-front-coverall-yellow-green",
  "hard-hat",
  "safety-boots",
  "dlk-desert-boots",
];

export async function FeaturedProducts() {
  const results = await Promise.all(
    FEATURED_SLUGS.map((slug) => productService.getProduct(slug))
  );
  const products = results.filter((p): p is Product => Boolean(p));

  return (
    <Section variant="light">
      <Container>
        <SectionTitle
          title="Featured products"
          action={
            <TextLink
              href="/shop"
              className="text-xs font-semibold uppercase tracking-[0.12em]"
            >
              View all products
            </TextLink>
          }
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 xl:grid-cols-6">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} showPrice={false} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
