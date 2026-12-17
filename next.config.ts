import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
};

export default nextConfig;
