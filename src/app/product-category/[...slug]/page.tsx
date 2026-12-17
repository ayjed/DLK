import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { CATEGORY_TREE } from "@/data/categories";
import { productService } from "@/lib/product-service";
import type { Category } from "@/lib/types";
import { pageMetadata, buildBreadcrumbJsonLd, buildCollectionJsonLd, serializeJsonLd } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

function collectCategoryParams(
  nodes: Category[],
  prefix: string[] = []
): { slug: string[] }[] {
  const result: { slug: string[] }[] = [];
  for (const node of nodes) {
    const path = [...prefix, node.slug];
    if (node.slug !== "all-products") result.push({ slug: path });
    if (node.children) {
      result.push(...collectCategoryParams(node.children, path));
    }
  }
  return result;
}

export function generateStaticParams() {
  return collectCategoryParams(CATEGORY_TREE);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const leafSlug = slug[slug.length - 1];
  const category = await productService.getCategoryBySlug(leafSlug);
  if (!category) return { title: "Category Not Found" };

  const [ancestry, products] = await Promise.all([
    productService.getCategoryAncestry(leafSlug),
    productService.getProductsByCategory(leafSlug),
  ]);
  const canonical = leafSlug === "all-products" ? "/shop" : `/product-category/${ancestry.map(c => c.slug).join("/")}`;
  return pageMetadata(
    `${category.name} | DLK Clothing Signatures`,
    `Browse ${category.name} in the DLK catalogue. Contact our Abuja team for availability, bulk supply and custom orders.`,
    canonical,
    products[0]?.images[0],
    products.length > 0,
  );
}

async function CategoryContent({ params }: PageProps) {
  const { slug } = await params;
  const leafSlug = slug[slug.length - 1];
  const category = await productService.getCategoryBySlug(leafSlug);
  if (!category) notFound();

  const [ancestry, products] = await Promise.all([
    productService.getCategoryAncestry(leafSlug),
    productService.getProductsByCategory(leafSlug),
  ]);
  if (leafSlug === "all-products") permanentRedirect("/shop");
  const canonical = ancestry.map(c => c.slug).join("/");
  if (slug.join("/") !== canonical) {
    if (slug.length !== 1) notFound();
    permanentRedirect(`/product-category/${canonical}`);
  }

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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbJsonLd(breadcrumbItems.map(b => ({ name: b.label, path: b.href })))) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildCollectionJsonLd(category.name, `/product-category/${canonical}`, products)) }} />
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
    </>
  );
}

export default function ProductCategoryPage({ params }: PageProps) {
  return (
    <main>
      <Section variant="light">
        <Container>
          <Suspense fallback={<p className="text-sm text-mute">Loading category...</p>}>
            <CategoryContent params={params} />
          </Suspense>
        </Container>
      </Section>
    </main>
  );
}
