import type { MetadataRoute } from "next";
import { CATEGORY_TREE } from "@/data/categories";
import { COLLECTIONS } from "@/data/collections";
import { PRESS_POSTS } from "@/data/press";
import { PUBLISHED_PRODUCTS } from "@/data/products";
import type { Category } from "@/lib/types";
import { absoluteUrl } from "@/lib/seo";

function collectCategoryPaths(
  nodes: Category[],
  prefix = "/product-category"
): string[] {
  const paths: string[] = [];
  for (const node of nodes) {
    if (node.slug === "all-products") continue;
    const current = `${prefix}/${node.slug}`;
    if (PUBLISHED_PRODUCTS.some(product => product.categorySlugs.some(slug => categoryContains(node, slug)))) paths.push(current);
    if (node.children) {
      paths.push(...collectCategoryPaths(node.children, current));
    }
  }
  return paths;
}

function categoryContains(node: Category, slug: string): boolean {
  return node.slug === slug || (node.children?.some(child => categoryContains(child, slug)) ?? false);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/bulk-custom",
    "/about-us",
    "/factory",
    "/contact",
    "/blog",
    "/term-conditions",
    "/privacy-policy",
  ];

  const categoryRoutes = collectCategoryPaths(CATEGORY_TREE);
  const collectionRoutes = COLLECTIONS.map((c) => `/collections/${c.slug}`);
  const pressRoutes = PRESS_POSTS.map((p) => `/blog/${p.slug}`);

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...collectionRoutes,
    ...pressRoutes,
  ].map((route) => ({
    url: absoluteUrl(route || "/"),
  })).concat(PUBLISHED_PRODUCTS.map(product => ({
    url: absoluteUrl(`/product/${product.slug}`),
    images: product.images.map(absoluteUrl),
  })));
}
