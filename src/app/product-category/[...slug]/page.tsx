import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { productService } from "@/lib/product-service";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const leafSlug = slug[slug.length - 1];
  const category = await productService.getCategoryBySlug(leafSlug);
  if (!category) return { title: "Category Not Found" };

  return {
    title: `${category.name} | DLK Clothing Signatures`,
    description: `Browse ${category.name} manufactured by DLK Clothing Signatures Limited in Lugbe, Abuja.`,
    alternates: { canonical: `/product-category/${slug.join("/")}` },
  };
}

export default async function ProductCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const leafSlug = slug[slug.length - 1];
  const category = await productService.getCategoryBySlug(leafSlug);
  if (!category) notFound();

  const [ancestry, products] = await Promise.all([
    productService.getCategoryAncestry(leafSlug),
    productService.getProductsByCategory(leafSlug),
  ]);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    ...ancestry.map((cat, idx) => {
      const path = ancestry
        .slice(0, idx + 1)
        .map((c) => c.slug)
        .join("/");
      return {
        label: cat.name,
        href:
          idx < ancestry.length - 1 ? `/product-category/${path}` : undefined,
      };
    }),
  ];

  const subCategories = category.children ?? [];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(
    breadcrumbItems.map((b) => ({ name: b.label, path: b.href }))
  );

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Section variant="light">
        <Container>
          <Breadcrumbs items={breadcrumbItems} />
          <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
            {category.name}
          </h1>

          {subCategories.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {subCategories.map((sub) => (
                <Link
                  key={sub.slug}
                  href={`/product-category/${slug.join("/")}/${sub.slug}`}
                  className="border border-line bg-fog px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-brand"
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          ) : null}

          <div className="mt-8">
            <ProductGrid
              products={products}
              categories={subCategories}
              showFilters={subCategories.length > 0 || products.length > 1}
            />
          </div>
        </Container>
      </Section>
    </main>
  );
}
