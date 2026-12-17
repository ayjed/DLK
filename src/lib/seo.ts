import type { Metadata } from "next";
import { SITE_INFO, SUPPORT_CONTACTS } from "@/data/site";
import type { PressPost, Product } from "@/lib/types";

export const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://dlk.com.ng").origin;
export const SEARCH_INDEXING_ENABLED = process.env.NEXT_PUBLIC_SEARCH_INDEXING !== "disabled";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
const defaultImage = "/images/factory-floor.webp";
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

export function pageMetadata(title: string, description: string, path: string, image = defaultImage, index = true): Metadata {
  const url = absoluteUrl(path);
  const indexable = index && SEARCH_INDEXING_ENABLED;
  return {
    title,
    description,
    alternates: { canonical: url, types: { "application/rss+xml": absoluteUrl("/feed.xml") } },
    robots: { index: indexable, follow: true, googleBot: { index: indexable, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: { type: "website", title, description, url, siteName: SITE_INFO.legalName, locale: "en_NG", images: [{ url: absoluteUrl(image), alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl(image)] },
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_INFO.legalName,
    alternateName: "DLK",
    url: SITE_URL,
    description: SITE_INFO.description,
    logo: absoluteUrl("/images/dlk-logo-transparent.webp"),
    image: [absoluteUrl("/images/factory-exterior.webp"), absoluteUrl(defaultImage)],
    telephone: SITE_INFO.phone,
    email: SITE_INFO.email,
    parentOrganization: { "@type": "Organization", name: SITE_INFO.divisionOf },
    contactPoint: SUPPORT_CONTACTS.map(({ phone }) => ({ "@type": "ContactPoint", telephone: phone, contactType: "customer service", availableLanguage: "English" })),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_INFO.address,
      addressLocality: "Abuja",
      addressRegion: "Federal Capital Territory",
      addressCountry: "NG",
    },
    location: {
      "@type": "Place",
      name: "DLK factory, Lugbe",
      url: absoluteUrl("/factory"),
      address: { "@type": "PostalAddress", streetAddress: SITE_INFO.address, addressLocality: "Abuja", addressRegion: "Federal Capital Territory", addressCountry: "NG" },
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org", "@type": "WebSite", "@id": WEBSITE_ID,
    url: SITE_URL, name: SITE_INFO.legalName, alternateName: "DLK",
    publisher: { "@id": ORGANIZATION_ID }, inLanguage: "en-NG",
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem", position: idx + 1, name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}

export function productDescription(product: Product) {
  return product.summary ?? (product.details?.length
    ? `${product.name}. ${product.details.slice(0, 2).join("; ")}. Request a quote from DLK in Abuja.`
    : `Browse ${product.name} in the DLK catalogue and contact our Abuja team for product specifications, availability and bulk pricing.`);
}

export function buildProductJsonLd(product: Product, category?: string) {
  const url = absoluteUrl(`/product/${product.slug}`);
  return {
    "@context": "https://schema.org", "@type": "Product", "@id": `${url}#product`,
    name: product.name, url,
    image: product.images.map(absoluteUrl),
    description: productDescription(product),
    ...(category ? { category } : {}),
    // The catalogue is quote-first; prices, stock and identifiers require verification.
  };
}

export function buildCollectionJsonLd(name: string, path: string, products: Product[]) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org", "@type": "CollectionPage", "@id": `${url}#page`,
    name, url, isPartOf: { "@id": WEBSITE_ID }, inLanguage: "en-NG",
    mainEntity: { "@type": "ItemList", numberOfItems: products.length,
      itemListElement: products.map((p, index) => ({ "@type": "ListItem", position: index + 1, url: absoluteUrl(`/product/${p.slug}`), name: p.name })) },
  };
}

export function buildArticleJsonLd(post: PressPost) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org", "@type": "Article", "@id": `${url}#article`,
    headline: post.title, description: post.summary, datePublished: post.date,
    url, mainEntityOfPage: url, inLanguage: "en-NG",
    author: { "@id": ORGANIZATION_ID }, publisher: { "@id": ORGANIZATION_ID },
  };
}
