import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Holidays & Destinations merge (25 Nov 2026): the old destinations index now lives on /holidays.
  // Country pages (/destinations/[slug]) are unaffected: only the exact path redirects.
  async redirects() {
    return [{ source: "/destinations", destination: "/holidays", permanent: true }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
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
