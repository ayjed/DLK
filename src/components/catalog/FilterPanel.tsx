"use client";

import type { Category } from "@/lib/types";

export type SortOption = "default" | "name-asc" | "name-desc";

type FilterPanelProps = {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalCount: number;
};

export function FilterPanel({
  categories,
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  totalCount,
}: FilterPanelProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <label
          htmlFor="catalog-category-filter"
          className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute"
        >
          Category
        </label>
        <select
          id="catalog-category-filter"
          value={selectedCategory}
          onChange={(e) => onSelectCategory(e.target.value)}
          className="h-11 rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
        >
          <option value="all">All categories</option>
          {categories
            .filter((c) => c.slug !== "all-products")
            .map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
        </select>
        <span className="text-xs text-mute">
          {totalCount} {totalCount === 1 ? "product" : "products"}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <label
          htmlFor="catalog-sort"
          className="text-[11px] font-semibold uppercase tracking-[0.12em] text-mute"
        >
          Sort
        </label>
        <select
          id="catalog-sort"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="h-11 rounded-[2px] border border-line bg-paper px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-brand"
        >
          <option value="default">Default order</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
        </select>
      </div>
    </div>
  );
}
