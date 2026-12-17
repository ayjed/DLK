import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { productService } from "@/lib/product-service";

describe("productService", () => {
  it("lists all 89 published products with distinct slugs, valid categories, and a local photo", async () => {
    const products = await productService.getProducts();
    expect(products).toHaveLength(89);
    expect(new Set(products.map(({ slug }) => slug)).size).toBe(products.length);
    for (const product of products) {
      expect(product.images[0], product.slug).toMatch(/^\/images\//);
      expect(existsSync(join(process.cwd(), "public", product.images[0]!)), product.slug).toBe(true);
      expect(product.categorySlugs.length, product.slug).toBeGreaterThan(0);
      for (const slug of product.categorySlugs) {
        expect(await productService.getCategoryBySlug(slug), product.slug).toBeDefined();
      }
    }
  });

  it("keeps unverified seed items out of public product lookups", async () => {
    expect(await productService.getProduct("dlk-tactical-backpack")).toBeUndefined();
    expect(await productService.getProduct("dlk-steel-toe-safety-boot")).toBeUndefined();
  });

  it("looks up a product by exact slug", async () => {
    const mask = await productService.getProduct("sterilized-disposable-mask");
    expect(mask?.name).toBe("Sterilized Disposable Mask (Blue)");
    expect(mask?.regulatory).toBe("NAFDAC REG. NO: A3-100274");
  });

  it("returns undefined for unknown product slug", async () => {
    const missing = await productService.getProduct("non-existent-slug");
    expect(missing).toBeUndefined();
  });

  it("resolves category ancestry from root to leaf", async () => {
    const ancestry = await productService.getCategoryAncestry("desert-boots");
    expect(ancestry.map((c) => c.slug)).toEqual([
      "footwear",
      "boots",
      "desert-boots",
    ]);
  });

  it("returns descendant products when querying parent category", async () => {
    const ppeProducts = await productService.getProductsByCategory(
      "personal-protective-equipment-ppe"
    );
    expect(ppeProducts.length).toBeGreaterThanOrEqual(7);
  });

  it("returns curated collections", async () => {
    const peak = await productService.getCollection("peak-picks");
    expect(peak?.collection.name).toBe("Peak Picks");
    expect(peak?.products.length).toBeGreaterThan(0);
  });

  it("searches products and categories case-insensitively", async () => {
    const res = await productService.search("coverall");
    expect(res.products.length).toBeGreaterThanOrEqual(2);
    expect(res.categories.some((c) => c.slug === "coverall-vests")).toBe(true);
  });
});
