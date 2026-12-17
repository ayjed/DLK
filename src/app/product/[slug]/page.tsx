import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductPriceAction } from "@/components/catalog/ProductPriceAction";
import { SEED_PRODUCTS } from "@/data/products";
import { productService } from "@/lib/product-service";
import { buildBreadcrumbJsonLd, buildProductJsonLd } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SEED_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await productService.getProduct(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} | DLK Clothing Signatures`,
    description:
      product.summary ??
      `${product.name} manufactured by DLK Clothing Signatures Limited in Lugbe, Abuja.`,
    alternates: { canonical: `/product/${product.slug}` },
  };
}

async function ProductContent({ params }: PageProps) {
  const { slug } = await params;
  const product = await productService.getProduct(slug);
  if (!product) notFound();

  const primaryCatSlug = product.categorySlugs[0];
  const [ancestry, categoryProducts, allProducts] = await Promise.all([
    primaryCatSlug ? productService.getCategoryAncestry(primaryCatSlug) : [],
    primaryCatSlug ? productService.getProductsByCategory(primaryCatSlug) : [],
    productService.getProducts(),
  ]);

  const related = [
    ...categoryProducts.filter((p) => p.slug !== product.slug),
    ...allProducts.filter(
      (p) =>
        p.slug !== product.slug &&
        !categoryProducts.some((cp) => cp.slug === p.slug)
    ),
  ].slice(0, 4);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    ...ancestry.map((cat, idx) => ({
      label: cat.name,
      href: `/product-category/${ancestry
        .slice(0, idx + 1)
        .map((c) => c.slug)
        .join("/")}`,
    })),
    { label: product.name },
  ];

  const categoryPath = ancestry.map((c) => c.slug).join("/");
  const categoryName = ancestry[ancestry.length - 1]?.name ?? primaryCatSlug;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(
    breadcrumbItems.map((b) => ({ name: b.label, path: b.href }))
  );
  const productJsonLd = buildProductJsonLd(product);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Section variant="light">
        <Container>
          <Breadcrumbs items={breadcrumbItems} />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="aspect-square w-full border border-line bg-fog p-6">
              <ImagePlaceholder
                slot={`products/${product.slug}-1`}
                width={1000}
                height={1000}
                className="border-0"
              />
            </div>

            <div>
              {categoryName ? (
                <Link
                  href={`/product-category/${categoryPath}`}
                  className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute hover:text-ink"
                >
                  {categoryName}
                </Link>
              ) : null}

              <h1 className="mt-2 font-display text-[26px] font-extrabold uppercase leading-[1.1] md:text-[34px]">
                {product.name}
              </h1>

              {product.regulatory ? (
                <p className="mt-3 inline-block border border-line bg-fog px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-ink">
                  {product.regulatory}
                </p>
              ) : null}

              {product.unverified ? (
                <p className="mt-3 border border-line bg-fog px-3 py-2 text-xs text-mute">
                  TODO(owner): confirm product availability and exact name.
                </p>
              ) : null}

              <ProductPriceAction product={product} />

              {product.details && product.details.length > 0 ? (
                <div className="mt-6">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
                    Specifications &amp; details
                  </h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink">
                    {product.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="mt-6 text-sm text-mute">
                  Contact our factory team in Lugbe, Abuja for sizing, fabric
                  options and bulk quantities.
                </p>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {related.length > 0 ? (
        <Section variant="light" className="border-t border-line">
          <Container>
            <SectionTitle title="Related products" />
            <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}

export default function ProductDetailPage({ params }: PageProps) {
  return (
    <main>
      <Suspense fallback={<Container className="py-12 text-sm text-mute">Loading product...</Container>}>
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}
