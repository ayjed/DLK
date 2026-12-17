import { SITE_INFO } from "@/data/site";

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
