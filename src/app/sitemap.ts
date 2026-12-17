import type { MetadataRoute } from "next";
import { CATEGORY_TREE } from "@/data/categories";
import { COLLECTIONS } from "@/data/collections";
import { PRESS_POSTS } from "@/data/press";
import { PUBLISHED_PRODUCTS } from "@/data/products";
import type { Category } from "@/lib/types";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dlk.com.ng";

function collectCategoryPaths(
  nodes: Category[],
  prefix = "/product-category"
): string[] {
  const paths: string[] = [];
  for (const node of nodes) {
    if (node.slug === "all-products") continue;
    const current = `${prefix}/${node.slug}`;
    paths.push(current);
    if (node.children) {
      paths.push(...collectCategoryPaths(node.children, current));
    }
  }
  return paths;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/new-arrivals",
    "/bulk-custom",
    "/about-us",
    "/factory",
    "/contact",
    "/blog",
    "/order-tracking",
    "/term-conditions",
    "/privacy-policy",
  ];

  const categoryRoutes = collectCategoryPaths(CATEGORY_TREE);
  const productRoutes = PUBLISHED_PRODUCTS.map((p) => `/product/${p.slug}`);
  const collectionRoutes = COLLECTIONS.map((c) => `/collections/${c.slug}`);
  const pressRoutes = PRESS_POSTS.map((p) => `/blog/${p.slug}`);

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...collectionRoutes,
    ...pressRoutes,
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
