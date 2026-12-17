import { SITE_INFO } from "@/data/site";
import type { Product } from "@/lib/types";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dlk.com.ng";

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_INFO.legalName,
    url: SITE_URL,
    description: SITE_INFO.description,
    telephone: SITE_INFO.phone,
    ...(SITE_INFO.email ? { email: SITE_INFO.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_INFO.address,
      addressLocality: "Abuja",
      addressCountry: "NG",
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.path ? { item: `${SITE_URL}${item.path}` } : {}),
    })),
  };
}

export function buildProductJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.slug,
    url: `${SITE_URL}/product/${product.slug}`,
    brand: {
      "@type": "Brand",
      name: SITE_INFO.legalName,
    },
    ...(product.summary ? { description: product.summary } : {}),
  };
}
