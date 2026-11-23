import type { Faq } from "@/components/faq/FaqSection";

/**
 * Airline guide pages (/airline-deals/[slug]) — ONE typed source for the guide pages, the Airline deals
 * directory (/flight-deals) and the header "Airlines" menu. One file per airline in this folder; the
 * shape mirrors a future Sanity `airline` document, so a CMS swap only replaces the loader in index.ts.
 *
 * Content rules (CLAUDE.md rule 4 + the airline brief):
 * - 123Flights is an independent agency: never "official", "partner" or "authorised" wording.
 * - Facts (hubs, UK airports, nonstop routes, cabins, fare brand names, loyalty, alliance) come from the
 *   airline's own website or the airport, listed in `sources` with `lastVerified`. Anything not verified
 *   is left out. No frequencies, durations, fleet sizes, destination counts or prices here.
 * - Baggage: never a universal allowance. Link the airline's official page (`fares.baggageUrl`).
 * - Routes: `kind` must match what was verified. "confirm" = we can quote it, details depend on dates.
 */

export type AirlineCategory = "africa" | "global" | "europe" | "middle-east" | "asia";
export type MenuGroup = "africa" | "middle-east" | "europe" | "asia" | "transatlantic";
export type MarketId = "nigeria" | "ghana" | "kenya" | "south-africa" | "zimbabwe" | "uganda" | "pakistan" | "uae" | "worldwide";

/** direct = nonstop service operated by the airline · connecting = one change at `via` · confirm = ask us. */
export type RouteKind = "direct" | "connecting" | "confirm";

export type AirlineRoute = {
  /** UK airport code (LHR, MAN…). */
  from: string;
  /** Destination airport code. */
  to: string;
  /** Destination city as travellers say it ("Dubai", "Lagos"). */
  city: string;
  country: string;
  kind: RouteKind;
  /** Connection airport code, for kind "connecting". */
  via?: string;
  /** One short line of destination context. */
  line: string;
};

export type AirlineGuide = {
  slug: string;
  /** Full name as shown in headings. */
  name: string;
  /** Short name for CTAs ("Get an Emirates quote", "Get a PIA quote"). */
  shortName: string;
  /** Article for the short name in CTAs: "a" or "an". */
  article: "a" | "an";
  iata: string;
  /** Brand accent colours, used sparingly (thin rules, dots). Decoration only: never text, never backgrounds. */
  accent: [string, ...string[]];
  hub: { code: string; city: string; airport: string };
  alliance?: "oneworld" | "Star Alliance" | "SkyTeam";
  loyalty?: string;

  // ---- Directory + menu ----
  categories: AirlineCategory[];
  menuGroup: MenuGroup;
  /** Short menu descriptor ("Via Dubai"). */
  menuLine: string;
  /** One-line directory card text. */
  cardLine: string;
  regions: string[];
  /** Destination markets our team can check with this airline (directory explorer). Options, not schedules. */
  markets: MarketId[];
  featured?: boolean;

  // ---- Page ----
  seo: { title: string; description: string };
  hero: {
    heading: string;
    intro: string;
    image: { src: string; alt: string; credit: string };
  };
  /** "How the journey works" strip in the hero; omit for airlines flying direct from the UK to most places. */
  journey?: { code: string; label: string }[];
  /** 1–2 short paragraphs, unique per airline. */
  overview: string[];
  /** Airline at a glance: only verified items. */
  glance: { label: string; value: string }[];
  ukAirports: { code: string; city: string; note?: string }[];
  routesTitle: string;
  routesIntro: string;
  routes: AirlineRoute[];
  onboard: {
    intro: string;
    cabins: { name: string; text: string }[];
    extras?: string[];
    image?: { src: string; alt: string; credit: string };
  };
  fares: {
    intro: string;
    /** Official fare family names, as published by the airline. */
    brands?: { name: string; text: string }[];
    /** Low-cost: base fare + paid extras. */
    lowCost?: boolean;
    baggage: string[];
    baggageUrl?: string;
  };
  /** The airline-specific section ("Connecting through Dubai", "Planning a trip to Pakistan"). */
  guide: { eyebrow: string; title: string; intro: string; points: { title: string; text: string }[] };
  faqs: Faq[];
  related: string[];
  sources: string[];
  lastVerified: string;
};
