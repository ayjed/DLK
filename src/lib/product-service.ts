import { CATEGORY_TREE } from "@/data/categories";
import { COLLECTIONS } from "@/data/collections";
import { PUBLISHED_PRODUCTS } from "@/data/products";
import type { Category, Collection, CollectionSlug, Product } from "@/lib/types";

export interface ProductService {
  getProducts(): Promise<Product[]>;
  getProduct(slug: string): Promise<Product | undefined>;
  getCategoryTree(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  getCategoryAncestry(slug: string): Promise<Category[]>;
  getProductsByCategory(slug: string): Promise<Product[]>;
  getCollection(
    slug: CollectionSlug
  ): Promise<{ collection: Collection; products: Product[] } | undefined>;
  search(query: string): Promise<{ products: Product[]; categories: Category[] }>;
}

function flattenCategories(nodes: Category[]): Category[] {
  const result: Category[] = [];
  for (const node of nodes) {
    result.push(node);
    if (node.children) {
      result.push(...flattenCategories(node.children));
    }
  }
  return result;
}

function collectDescendantSlugs(node: Category): string[] {
  const slugs = [node.slug];
  if (node.children) {
    for (const child of node.children) {
      slugs.push(...collectDescendantSlugs(child));
    }
  }
  return slugs;
}

const ALL_CATEGORIES = flattenCategories(CATEGORY_TREE);
const CATEGORY_BY_SLUG = new Map(ALL_CATEGORIES.map((c) => [c.slug, c]));

export const productService: ProductService = {
  async getProducts() {
    return PUBLISHED_PRODUCTS;
  },

  async getProduct(slug: string) {
    return PUBLISHED_PRODUCTS.find((p) => p.slug === slug);
  },

  async getCategoryTree() {
    return CATEGORY_TREE;
  },

  async getCategoryBySlug(slug: string) {
    return CATEGORY_BY_SLUG.get(slug);
  },

  async getCategoryAncestry(slug: string) {
    const ancestry: Category[] = [];
    let current = CATEGORY_BY_SLUG.get(slug);
    while (current) {
      ancestry.unshift(current);
      current = current.parentSlug
        ? CATEGORY_BY_SLUG.get(current.parentSlug)
        : undefined;
    }
    return ancestry;
  },

  async getProductsByCategory(slug: string) {
    if (slug === "all-products") {
      return PUBLISHED_PRODUCTS;
    }
    const category = CATEGORY_BY_SLUG.get(slug);
    if (!category) return [];
    const validSlugs = new Set(collectDescendantSlugs(category));
    return PUBLISHED_PRODUCTS.filter((p) =>
      p.categorySlugs.some((s) => validSlugs.has(s))
    );
  },

  async getCollection(slug: CollectionSlug) {
    const collection = COLLECTIONS.find((c) => c.slug === slug);
    if (!collection) return undefined;
    const products = collection.productSlugs
      .map((s) => PUBLISHED_PRODUCTS.find((p) => p.slug === s))
      .filter((p): p is Product => Boolean(p));
    return { collection, products };
  },

  async search(query: string) {
    const q = query.trim().toLowerCase();
    if (!q) return { products: [], categories: [] };
    const products = PUBLISHED_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.details?.some((d) => d.toLowerCase().includes(q)) ||
        p.categorySlugs.some((c) => c.toLowerCase().includes(q))
    );
    const categories = ALL_CATEGORIES.filter(
      (c) =>
        c.slug !== "all-products" &&
        (c.name.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q))
    );
    return { products, categories };
  },
};
