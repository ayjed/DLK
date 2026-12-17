"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/catalog/ProductCard";
import {
  FilterPanel,
  type SortOption,
} from "@/components/catalog/FilterPanel";
import type { Category, Product } from "@/lib/types";

type ProductGridProps = {
  products: Product[];
  categories?: Category[];
  showFilters?: boolean;
  pageSize?: number;
};

export function ProductGrid({
  products,
  categories = [],
  showFilters = true,
  pageSize = 12,
}: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [page, setPage] = useState(1);

  const categorySlugMap = useMemo(() => {
    const map = new Map<string, Set<string>>();
    function collect(cat: Category): string[] {
      const slugs = [cat.slug];
      if (cat.children) {
        for (const child of cat.children) {
          slugs.push(...collect(child));
        }
      }
      return slugs;
    }
    for (const cat of categories) {
      map.set(cat.slug, new Set(collect(cat)));
    }
    return map;
  }, [categories]);

  const filtered = useMemo(() => {
    let list = products;
    if (selectedCategory !== "all") {
      const valid = categorySlugMap.get(selectedCategory);
      list = list.filter((p) =>
        p.categorySlugs.some((s) =>
          valid ? valid.has(s) : s === selectedCategory
        )
      );
    }
    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "name-desc") {
      return [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [products, selectedCategory, sortBy, categorySlugMap]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div>
      {showFilters ? (
        <FilterPanel
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={(slug) => {
            setSelectedCategory(slug);
            setPage(1);
          }}
          sortBy={sortBy}
          onSortChange={(sort) => {
            setSortBy(sort);
            setPage(1);
          }}
          totalCount={filtered.length}
        />
      ) : null}

      {paginated.length === 0 ? (
        <div className="border border-line bg-fog p-8 text-center">
          <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-ink">
            No products found
          </p>
          <p className="mt-2 text-sm text-mute">
            Try clearing your filter or request a custom quote from our factory.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {selectedCategory !== "all" ? (
              <Button
                variant="dark"
                onClick={() => {
                  setSelectedCategory("all");
                  setPage(1);
                }}
              >
                Reset filter
              </Button>
            ) : (
              <Button variant="dark" href="/shop">
                View all products
              </Button>
            )}
            <Button variant="outline-dark" href="/bulk-custom">
              Request a quote
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {paginated.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}

      {totalPages > 1 ? (
        <div className="mt-10 flex items-center justify-center gap-3 border-t border-line pt-6">
          <Button
            variant="outline-dark"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <span className="text-xs font-medium uppercase tracking-[0.1em] text-mute">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline-dark"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </Button>
        </div>
      ) : null}
    </div>
  );
}
