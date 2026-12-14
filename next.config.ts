import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/images/flight-heroes/:asset",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    }];
  },
  // Holidays & Destinations merge (25 Nov 2026): the old destinations index now lives on /holidays.
  // Country pages (/destinations/[slug]) are unaffected: only the exact path redirects.
  async redirects() {
    return [
      { source: "/destinations", destination: "/holidays", permanent: true },
      // 8 Dec 2026: the flight-focused country pages moved to /flights-to/<slug> (one hop; unknown slugs then 404).
      { source: "/destinations/:slug", destination: "/flights-to/:slug", permanent: true },
      // Ads landing page (7 Dec 2026): the singular URL is a common typo/ad variant; one hop to the primary page.
    ];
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
