import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  buildProductJsonLd,
  buildWebsiteJsonLd,
  buildCollectionJsonLd,
  pageMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import { PUBLISHED_PRODUCTS, SEED_PRODUCTS } from "@/data/products";

describe("SEO & Metadata routes", () => {
  it("builds Organization JSON-LD with verified DLK details", () => {
    const org = buildOrganizationJsonLd();
    expect(org["@type"]).toBe("Organization");
    expect(org.name).toBe("DLK Clothing Signatures Limited");
    expect(org.telephone).toBe("+234 703 986 3757");
    expect(org.contactPoint).toHaveLength(3);
    expect(buildWebsiteJsonLd().publisher["@id"]).toBe(org["@id"]);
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
    expect(jsonLd.url).toContain(SEED_PRODUCTS[0]!.slug);
    expect(jsonLd.image[0]).toMatch(/^https?:\/\//);
    expect(jsonLd).not.toHaveProperty("offers");
    expect(jsonLd).not.toHaveProperty("aggregateRating");
  });

  it("uses page-specific canonical and share URLs and supports noindex", () => {
    const meta = pageMetadata("Catalogue", "Product search", "/search", undefined, false);
    expect(meta.alternates?.canonical).toMatch(/\/search$/);
    expect(meta.openGraph?.url).toBe(meta.alternates?.canonical);
    expect(meta.robots).toMatchObject({ index: false });
    expect(serializeJsonLd({ value: "</script>" })).not.toContain("<");
  });

  it("describes all listed catalogue items", () => {
    const schema = buildCollectionJsonLd("Catalogue", "/shop", PUBLISHED_PRODUCTS);
    expect(schema.mainEntity.numberOfItems).toBe(PUBLISHED_PRODUCTS.length);
  });

  it("generates sitemap including static, category, product, collection, and press routes", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.filter(u => u.includes("/product/"))).toHaveLength(PUBLISHED_PRODUCTS.length);
    expect(entries.filter(e => e.url.includes("/product/")).every(e => e.images?.length)).toBe(true);
    expect(urls.some(u => /\/(new-arrivals|search|cart|order-tracking|my-account)$/.test(u))).toBe(false);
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
