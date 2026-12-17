import type { MetadataRoute } from "next";
import { SITE_URL, SEARCH_INDEXING_ENABLED } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/styleguide"],
      },
    ],
    ...(SEARCH_INDEXING_ENABLED ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
