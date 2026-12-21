import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        // www -> Apex (kanonische Domain ohne www)
        source: "/:path*",
        has: [{ type: "host", value: "www.rechneronlinekostenlos.com" }],
        destination: "https://rechneronlinekostenlos.com/:path*",
        permanent: true,
      },
      {
        source: "/rechner/brutto-netto-rechner-2026",
        destination: "/rechner/brutto-netto-rechner",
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
