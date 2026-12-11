import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/rechner/brutto-netto-rechner",
        destination: "/rechner/brutto-netto-rechner-2026",
        permanent: true,
      },
      {
        source: "/rechner/stundenlohnrechner-2026",
        destination: "/rechner/stundenlohnrechner",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
