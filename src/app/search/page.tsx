import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/catalog/Breadcrumbs";
import { ProductCard } from "@/components/catalog/ProductCard";
import { productService } from "@/lib/product-service";

export const metadata: Metadata = pageMetadata(
  "Search Catalogue | DLK Clothing Signatures",
  "Search DLK Clothing Signatures products and categories.",
  "/search", undefined, false,
);

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const results = query
    ? await productService.search(query)
    : { products: [], categories: [] };

  return (
    <>
      <h1 className="font-display text-[28px] font-extrabold uppercase leading-[1.05] md:text-[40px]">
        {query ? `Search results for "${query}"` : "Search catalogue"}
      </h1>

      <form
        action="/search"
        method="GET"
        className="mt-6 flex max-w-xl border border-line"
      >
        <label htmlFor="page-search-input" className="sr-only">
          Search products
        </label>
        <input
          id="page-search-input"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Search PPE, uniforms, boots, bags..."
          className="h-11 flex-1 bg-paper px-4 text-sm text-ink placeholder:text-mute focus-visible:outline-2 focus-visible:outline-brand"
        />
        <Button type="submit" variant="dark">
          Search
        </Button>
      </form>

      {query &&
      results.categories.length === 0 &&
      results.products.length === 0 ? (
        <div className="mt-10 border border-line bg-fog p-8">
          <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-ink">
            No results found
          </p>
          <p className="mt-2 text-sm text-mute">
            Try another search term, browse all products, or request a custom
            quote.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/shop" variant="dark">
              View all products
            </Button>
            <Button href="/bulk-custom" variant="outline-dark">
              Request a quote
            </Button>
          </div>
        </div>
      ) : null}

      {results.categories.length > 0 ? (
        <div className="mt-8">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
            Matching categories
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {results.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/product-category/${cat.slug}`}
                className="border border-line bg-fog px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-ink hover:border-ink"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      {results.products.length > 0 ? (
        <div className="mt-8">
          <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
            Matching products ({results.products.length})
          </h2>
          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {results.products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <main>
      <Section variant="light">
        <Container>
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Search" }]}
          />
          <Suspense
            fallback={
              <p className="text-sm text-mute">Loading search results...</p>
            }
          >
            <SearchResults searchParams={searchParams} />
          </Suspense>
        </Container>
      </Section>
    </main>
  );
}
