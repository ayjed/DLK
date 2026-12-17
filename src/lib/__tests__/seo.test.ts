import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  buildProductJsonLd,
} from "@/lib/seo";
import { SEED_PRODUCTS } from "@/data/products";

describe("SEO & Metadata routes", () => {
  it("builds Organization JSON-LD with verified DLK details", () => {
    const org = buildOrganizationJsonLd();
    expect(org["@type"]).toBe("Organization");
    expect(org.name).toBe("DLK Clothing Signatures Limited");
    expect(org.telephone).toBe("+234 703 986 3757");
  });

  it("builds BreadcrumbList JSON-LD", () => {
    const crumbs = buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Shop", path: "/shop" },
    ]);
    expect(crumbs["@type"]).toBe("BreadcrumbList");
    expect(crumbs.itemListElement).toHaveLength(2);
    expect(crumbs.itemListElement[1]?.position).toBe(2);
  });

  it("builds Product JSON-LD", () => {
    const jsonLd = buildProductJsonLd(SEED_PRODUCTS[0]!);
    expect(jsonLd["@type"]).toBe("Product");
    expect(jsonLd.sku).toBe(SEED_PRODUCTS[0]!.slug);
  });

  it("generates sitemap including static, category, product, collection, and press routes", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls.some((u) => u.endsWith("/shop"))).toBe(true);
    expect(
      urls.some((u) => u.endsWith("/product-category/footwear/boots/desert-boots"))
    ).toBe(true);
    expect(
      urls.some((u) => u.endsWith("/product/sterilized-disposable-mask"))
    ).toBe(true);
    expect(urls.some((u) => u.endsWith("/collections/peak-picks"))).toBe(true);
    expect(
      urls.some((u) =>
        u.endsWith("/blog/vp-osinbajo-visits-to-dlk-clothing-signature-limited")
      )
    ).toBe(true);
  });

  it("generates robots.txt disallowing /api/ and /styleguide", () => {
    const res = robots();
    expect(res.sitemap).toContain("/sitemap.xml");
    const firstRule = Array.isArray(res.rules) ? res.rules[0] : res.rules;
    expect(firstRule?.disallow).toEqual(["/api/", "/styleguide"]);
  });
});
