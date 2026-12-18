import type { MetadataRoute } from "next";
import { airlineGuidePath, airlineGuides } from "@/data/airline-guides";
import { countries, countryPath, holidayPath, isIndexable } from "@/data/countries";
import { holidayGuideFor } from "@/data/holiday-country-guides";
import { holidayPurposePath, holidayPurposes } from "@/data/holiday-purposes";
import { purposeGuides, purposePath } from "@/data/purpose-guides";
import { seasonGuides, seasonPath } from "@/data/season-guides";
import { absoluteUrl } from "@/lib/seo";

// Absolute URLs on the canonical origin (siteConfig.url: NEXT_PUBLIC_SITE_URL, else the production origin;
// never localhost in a production build). Each URL here is exactly the page's canonical (no redirects).
// TODO: add each route here as it is built (see CLAUDE.md "Routes").
// Never list noindex pages: /thank-you, /flights/results, /privacy-policy (draft), country pages until
// `isIndexable` (src/data/countries.ts), /destinations (308 → /holidays) and /destinations/<slug> (308 → /flights-to/<slug>). See docs/SEO.md.
//
// Flight details (/flights/[offerId]) are deliberately NOT listed (reviewed 5 Dec 2026): every fare is still
// SAMPLE data (src/data/offers.ts), fares expire and change daily, and expired pages stay up as "no longer
// available". They are noindex, follow. Revisit only when real, checked fares come from Sanity, and then list
// a fare ONLY if it is live and its page is switched to index in the same change (one rule for both).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/flights"), changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/flight-deals"), changeFrequency: "daily", priority: 0.8 },
    { url: absoluteUrl("/flights-to-africa"), changeFrequency: "weekly", priority: 0.9 },
    // Campaign pages: /flights-to-caribbean is indexed; /ethiopian-airline (noindex) and /flight-to-africa
    // (canonical /flights-to-africa) are ads-only and stay out.
    { url: absoluteUrl("/flights-to-caribbean"), changeFrequency: "weekly", priority: 0.8 },
    ...airlineGuides.map((a) => ({ url: absoluteUrl(airlineGuidePath(a)), changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: absoluteUrl("/holidays"), changeFrequency: "weekly", priority: 0.8 },
    ...holidayPurposes.map(({ id }) => ({ url: absoluteUrl(holidayPurposePath(id)), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...countries
      .filter(isIndexable)
      .map((c) => ({ url: absoluteUrl(countryPath(c)), changeFrequency: "weekly" as const, priority: 0.8 })),
    // Holiday country pages (independent content, own canonical).
    ...countries
      .filter((c) => c.contentReady && holidayGuideFor(c.slug))
      .map((c) => ({ url: absoluteUrl(holidayPath(c)), changeFrequency: "monthly" as const, priority: 0.7 })),
    // Seasonal flight pages (homepage "Plan around the holidays").
    ...seasonGuides.map((g) => ({ url: absoluteUrl(seasonPath(g.id)), changeFrequency: "monthly" as const, priority: 0.7 })),
    // Travel-purpose pages (homepage "Your reason to travel").
    ...purposeGuides.map((g) => ({ url: absoluteUrl(purposePath(g.id)), changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: absoluteUrl("/request-a-quote"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.5 },
  ];
}
