import { airlineGuidePath, airlineGuideLogo, airlineGuides, airlineGuideBySlug } from "@/data/airline-guides";
import type { AirlineCategory, AirlineGuide, MarketId } from "@/data/airline-guides/types";
import type { AirlineLogo } from "@/data/airlines";

/**
 * Airline deals page (/flight-deals) helpers: directory categories, the "Where can we take you?"
 * destination markets, and serialisable card data. The airlines themselves come ONLY from
 * src/data/airline-guides/ (one source for guide pages, directory and header menu).
 * `markets` on each airline = options our team can CHECK for that destination, never a claim that the
 * airline flies there directly. UI copy keeps that framing.
 */

export type { AirlineCategory, MarketId };

export const airlineCategories: { id: AirlineCategory | "all"; label: string }[] = [
  { id: "all", label: "All airlines" },
  { id: "africa", label: "Africa specialists" },
  { id: "global", label: "Global connections" },
  { id: "europe", label: "UK & Europe" },
  { id: "middle-east", label: "Middle East" },
  { id: "asia", label: "Asia & beyond" },
];

/** Destination markets for the "Where can we take you?" explorer (popular UK outbound markets). */
export type Market = {
  id: MarketId;
  label: string;
  /** Main airports, shown as "Lagos (LOS) · Abuja (ABV)". */
  airports: { code: string; city: string }[];
  /** Destination airport passed to /request-a-quote?to= (must be a code parseSearch accepts). */
  quoteTo?: string;
  image?: { src: string; alt: string };
  line: string;
};

export const markets: Market[] = [
  {
    id: "nigeria",
    label: "Nigeria",
    airports: [{ code: "LOS", city: "Lagos" }, { code: "ABV", city: "Abuja" }],
    quoteTo: "LOS",
    image: { src: "/images/destinations/lagos.jpg", alt: "The Lekki-Ikoyi Link Bridge in Lagos lit up at night" },
    line: "Lagos and Abuja for family visits, weddings and business.",
  },
  {
    id: "ghana",
    label: "Ghana",
    airports: [{ code: "ACC", city: "Accra" }],
    quoteTo: "ACC",
    image: { src: "/images/destinations/accra.jpg", alt: "Independence Arch in Accra under a blue sky" },
    line: "Options to Accra through London and the major European, African and Gulf hubs.",
  },
  {
    id: "kenya",
    label: "Kenya",
    airports: [{ code: "NBO", city: "Nairobi" }],
    quoteTo: "NBO",
    image: { src: "/images/destinations/nairobi.jpg", alt: "Nairobi skyline with the Kenyatta International Convention Centre" },
    line: "Nairobi for family, business and the start of a safari.",
  },
  {
    id: "south-africa",
    label: "South Africa",
    airports: [{ code: "JNB", city: "Johannesburg" }, { code: "CPT", city: "Cape Town" }],
    quoteTo: "JNB",
    image: { src: "/images/destinations/cape-town.jpg", alt: "Table Mountain above Cape Town in golden light" },
    line: "Johannesburg and Cape Town, with options through London, Europe and the Gulf.",
  },
  {
    id: "zimbabwe",
    label: "Zimbabwe",
    airports: [{ code: "HRE", city: "Harare" }],
    quoteTo: "HRE",
    line: "Connecting options to Harare through African and Gulf hubs.",
  },
  {
    id: "uganda",
    label: "Uganda",
    airports: [{ code: "EBB", city: "Entebbe" }],
    quoteTo: "EBB",
    line: "Entebbe on Lake Victoria, the gateway to Kampala and the rest of Uganda.",
  },
  {
    id: "pakistan",
    label: "Pakistan",
    airports: [{ code: "ISB", city: "Islamabad" }, { code: "LHE", city: "Lahore" }],
    quoteTo: "ISB",
    image: { src: "/images/destinations/islamabad.jpg", alt: "The Faisal Mosque and one of its minarets in Islamabad" },
    line: "Islamabad and Lahore for family visits, weddings and Ramadan or Eid travel.",
  },
  {
    id: "uae",
    label: "UAE",
    airports: [{ code: "DXB", city: "Dubai" }],
    quoteTo: "DXB",
    image: { src: "/images/destinations/dubai.jpg", alt: "The Dubai skyline and Burj Khalifa silhouetted at sunset over the water" },
    line: "Dubai as a destination in itself, or a stopover on the way somewhere further.",
  },
  {
    id: "worldwide",
    label: "Worldwide",
    airports: [],
    image: { src: "/images/destinations/worldwide.jpg", alt: "Clouds seen from above under a blue sky" },
    line: "Anywhere else in the world: tell us where and we'll check the airlines that fit.",
  },
];


/** Featured first, then A–Z. */
export const sortedAirlines = () =>
  [...airlineGuides].sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || a.name.localeCompare(b.name));

export const airlineBySlug = airlineGuideBySlug;

/** Serialisable card data for client components (directory, destination explorer). */
export type AirlineCardData = {
  slug: string;
  name: string;
  iata: string;
  hub: { code: string; city: string };
  line: string;
  regions: string[];
  categories: AirlineCategory[];
  markets: MarketId[];
  logo?: AirlineLogo;
  /** Guide page (/airline-deals/[slug]). */
  guidePath: string;
  /** Lower-case text the directory search matches against (name, code, hub, regions, categories, destinations). */
  keywords: string;
};

export function airlineCard(a: AirlineGuide): AirlineCardData {
  const categoryLabels = a.categories.map((c) => airlineCategories.find((x) => x.id === c)?.label ?? "");
  const marketLabels = a.markets.map((m) => markets.find((x) => x.id === m)?.label ?? "");
  return {
    slug: a.slug,
    name: a.name,
    iata: a.iata,
    hub: { code: a.hub.code, city: a.hub.city },
    line: a.cardLine,
    regions: a.regions,
    categories: a.categories,
    markets: a.markets,
    logo: airlineGuideLogo(a),
    guidePath: airlineGuidePath(a),
    keywords: [a.name, a.shortName, a.iata, a.hub.city, a.hub.code, ...a.regions, ...categoryLabels, ...marketLabels].join(" ").toLowerCase(),
  };
}

/** Quote link naming the airline, read by /request-a-quote (see airlineBySlug); optional destination. */
export const cardQuotePath = (a: Pick<AirlineCardData, "slug">, to?: string) =>
  `/request-a-quote?${new URLSearchParams({ airline: a.slug, ...(to ? { to } : {}) }).toString()}`;
