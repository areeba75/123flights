import type { Metadata } from "next";
import type { CampaignLanding } from "@/data/campaign-landings";
import { openGraphFor } from "@/lib/seo";

/** Metadata for a paid-ads landing page (src/data/campaign-landings.ts). */
export function campaignMetadata(c: CampaignLanding): Metadata {
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: c.path },
    ...(c.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: openGraphFor(c.path, {
      title: `${c.title} | 123Flights`,
      description: c.description,
      images: [{ url: c.hero.image, alt: c.hero.imageAlt }],
    }),
  };
}
