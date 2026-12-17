import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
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
    <Section variant="light" id="featured-products" className="home-catalogue scroll-mt-32">
      <Container>
        <div className="home-section-reveal mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-ink/20 pb-6 md:mb-12">
          <h2 className="font-display text-[clamp(2.25rem,5.7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.055em]">
            Featured products
          </h2>
          <TextLink href="/shop" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
            View catalogue <ArrowUpRight aria-hidden="true" size={15} />
          </TextLink>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 md:gap-x-6 md:gap-y-10">
          {products.map((product) => (
            <div key={product.slug} className="home-product-panel">
              <ProductCard product={product} showPrice={false} />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
