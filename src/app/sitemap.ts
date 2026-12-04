import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { airlineGuidePath, airlineGuides } from "@/data/airline-guides";
import { countries, countryPath, isIndexable } from "@/data/countries";

// TODO: add each route here as it is built (see CLAUDE.md "Routes").
// Never list noindex pages: /thank-you, /flights/results, /flights/[offerId], /privacy-policy (draft), and
// country pages until `contentReady` (src/data/countries.ts). See docs/SEO.md.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/flights`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteConfig.url}/flight-deals`, changeFrequency: "daily", priority: 0.8 },
    ...airlineGuides.map((a) => ({ url: `${siteConfig.url}${airlineGuidePath(a)}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    // /destinations redirects to /holidays (Holidays & Destinations); country pages stay at /destinations/[slug].
    { url: `${siteConfig.url}/holidays`, changeFrequency: "weekly", priority: 0.8 },
    ...countries
      .filter(isIndexable)
      .map((c) => ({ url: `${siteConfig.url}${countryPath(c)}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    { url: `${siteConfig.url}/request-a-quote`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
