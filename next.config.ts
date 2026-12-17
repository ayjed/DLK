import type { NextConfig } from "next";
import { CATEGORY_TREE } from "./src/data/categories";
import type { Category } from "./src/lib/types";

function categoryRedirects(nodes: Category[], parents: string[] = []) {
  const redirects: { source: string; destination: string; permanent: true }[] = [];
  for (const node of nodes) {
    const path = [...parents, node.slug];
    if (parents.length) {
      redirects.push({ source: `/product-category/${node.slug}`, destination: `/product-category/${path.join("/")}`, permanent: true });
    }
    if (node.children) redirects.push(...categoryRedirects(node.children, path));
  }
  return redirects;
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/product-category/all-products", destination: "/shop", permanent: true },
      ...categoryRedirects(CATEGORY_TREE),
      {
        source: "/vp-osinbajo-visits-to-dlk-clothing-signature-limited",
        destination: "/blog/vp-osinbajo-visits-to-dlk-clothing-signature-limited",
        permanent: true,
      },
      {
        source: "/dlk-exhibiting-at-intra-africa-trade-fair",
        destination: "/blog/dlk-exhibiting-at-intra-africa-trade-fair",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
};

export default nextConfig;
