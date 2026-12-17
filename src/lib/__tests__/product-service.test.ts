import { describe, expect, it } from "vitest";
import { productService } from "@/lib/product-service";

describe("productService", () => {
  it("resolves all 25 seed products", async () => {
    const products = await productService.getProducts();
    expect(products).toHaveLength(25);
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
