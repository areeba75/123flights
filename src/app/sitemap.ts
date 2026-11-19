import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// TODO: add each route here as it is built (see CLAUDE.md "Routes").
// Never list noindex pages: /thank-you, /flights/results, /privacy-policy (draft). See docs/SEO.md.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/flights`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteConfig.url}/flight-deals`, changeFrequency: "daily", priority: 0.8 },
    { url: `${siteConfig.url}/request-a-quote`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
