import { pageMetadata, buildCollectionJsonLd, serializeJsonLd } from "@/lib/seo";
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { COLLECTIONS } from "@/data/collections";
import { productService } from "@/lib/product-service";
import type { CollectionSlug } from "@/lib/types";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const VALID_COLLECTIONS = new Set<string>(["peak-picks", "top-sellers"]);

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!VALID_COLLECTIONS.has(slug)) return { title: "Collection Not Found" };
  const data = await productService.getCollection(slug as CollectionSlug);
  if (!data) return { title: "Collection Not Found" };

  return pageMetadata(`${data.collection.name} | DLK Clothing Signatures`, data.collection.description, `/collections/${slug}`, data.products[0]?.images[0], data.products.length > 0);
}

async function CollectionContent({ params }: PageProps) {
  const { slug } = await params;
  if (!VALID_COLLECTIONS.has(slug)) notFound();
  const data = await productService.getCollection(slug as CollectionSlug);
  if (!data) notFound();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildCollectionJsonLd(data.collection.name, `/collections/${slug}`, data.products)) }} />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Collections", href: "/shop" },
          { label: data.collection.name },
        ]}
      />
      <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
        {data.collection.name}
      </h1>
      <p className="mt-2 max-w-[65ch] text-base text-mute">
        {data.collection.description}
      </p>
      <div className="mt-8">
        <ProductGrid products={data.products} showFilters={false} />
      </div>
    </>
  );
}

export default function CollectionPage({ params }: PageProps) {
  return (
    <main>
      <Section variant="light">
        <Container>
          <Suspense fallback={<p className="text-sm text-mute">Loading collection...</p>}>
            <CollectionContent params={params} />
          </Suspense>
        </Container>
      </Section>
    </main>
  );
}
