import { allAirports, regionOf, type Airport, type Region } from "@/data/airports";
import { countryGuides } from "@/data/country-guides";

/**
 * Country landing pages: /destinations/[slug] ("Flights to Nigeria from the UK").
 * Typed here so Sanity can replace it later (CLAUDE.md "Code conventions").
 *
 * SEO: a page is only indexed (and listed in sitemap.ts) once `contentReady: true`. The travel guide,
 * FAQs and meta description for each country live in src/data/country-guides.ts (3 Dec 2026: written for
 * all 16 countries, placeholder copy removed). A new country needs its own guide there before it is set
 * `contentReady: true`; without one the page shows no guide or FAQs and stays noindex.
 *
 * Facts (capital, currency, language) are general reference facts; re-check them before launch.
 */

export type ContentSection = { heading: string; paragraphs: string[]; points?: string[] };
export type Faq = { q: string; a: string };

export type Country = {
  slug: string;
  name: string;
  /** ISO 3166-1 alpha-2, for the flag icon. */
  iso: string;
  /** Airports we quote in this country (codes from src/data/airports.ts), main one first. */
  airports: string[];
  /** Hero photo (public/images/destinations). Missing → the worldwide photo. */
  image?: string;
  imageAlt?: string;
  /** One short line for the Holidays & Destinations grid. Places only, no claims. */
  tagline: string;
  /** One or two sentences under the H1. Unique per country. */
  intro: string;
  facts: { capital: string; currency: string; language: string };
  /** true = real content in place: page is indexed and listed in the sitemap. */
  contentReady: boolean;
};

export const countries: Country[] = [
  // ---------- Africa (main focus) ----------
  {
    slug: "nigeria",
    name: "Nigeria",
    iso: "NG",
    airports: ["LOS", "ABV", "PHC"],
    tagline: "Lagos energy, Abuja and family reunions",
    image: "/images/destinations/lagos.jpg",
    imageAlt: "The Lekki-Ikoyi Link Bridge in Lagos lit up at night",
    intro: "Flights from the UK to Lagos, Abuja and Port Harcourt, for trips home, weddings, business and holidays.",
    facts: { capital: "Abuja", currency: "Nigerian naira (NGN)", language: "English" },
    contentReady: true,
  },
  {
    slug: "ghana",
    name: "Ghana",
    iso: "GH",
    airports: ["ACC"],
    tagline: "Accra, the Gold Coast and warm welcomes",
    image: "/images/destinations/accra.jpg",
    imageAlt: "Independence Arch in Accra under a blue sky",
    intro: "Flights from the UK to Accra, whether you are visiting family, celebrating or exploring Ghana's coast.",
    facts: { capital: "Accra", currency: "Ghanaian cedi (GHS)", language: "English" },
    contentReady: true,
  },
  {
    slug: "kenya",
    name: "Kenya",
    iso: "KE",
    airports: ["NBO"],
    tagline: "Nairobi, safari country and the coast",
    image: "/images/destinations/nairobi.jpg",
    imageAlt: "Nairobi skyline with the Kenyatta International Convention Centre",
    intro: "Flights from the UK to Nairobi, the gateway to Kenya's cities, coast and safari country.",
    facts: { capital: "Nairobi", currency: "Kenyan shilling (KES)", language: "English and Swahili" },
    contentReady: true,
  },
  {
    slug: "south-africa",
    name: "South Africa",
    iso: "ZA",
    airports: ["JNB", "CPT"],
    tagline: "Cape Town, Johannesburg and the winelands",
    image: "/images/destinations/cape-town.jpg",
    imageAlt: "Table Mountain above Cape Town in golden light",
    intro: "Flights from the UK to Johannesburg and Cape Town, for family visits, city breaks and safaris.",
    facts: { capital: "Pretoria, Cape Town and Bloemfontein", currency: "South African rand (ZAR)", language: "12 official languages, including English" },
    contentReady: true,
  },
  {
    slug: "ethiopia",
    name: "Ethiopia",
    iso: "ET",
    airports: ["ADD"],
    image: "/images/destinations/ethiopia.jpg",
    imageAlt: "Evening traffic on a wide boulevard lined with hotels and office towers in Addis Ababa",
    tagline: "Addis Ababa, highlands and ancient history",
    intro: "Flights from the UK to Addis Ababa, for visits home, business trips and journeys across East Africa.",
    facts: { capital: "Addis Ababa", currency: "Ethiopian birr (ETB)", language: "Amharic" },
    contentReady: true,
  },
  {
    slug: "uganda",
    name: "Uganda",
    iso: "UG",
    airports: ["EBB"],
    image: "/images/destinations/uganda.jpg",
    imageAlt: "Acacia trees and flooded grassland on the Ugandan savannah",
    tagline: "Kampala, the Nile and national parks",
    intro: "Flights from the UK to Entebbe, the international airport for Kampala and the rest of Uganda.",
    facts: { capital: "Kampala", currency: "Ugandan shilling (UGX)", language: "English and Swahili" },
    contentReady: true,
  },
  {
    slug: "tanzania",
    name: "Tanzania",
    iso: "TZ",
    airports: ["DAR"],
    image: "/images/destinations/tanzania.jpg",
    imageAlt: "Trekkers on the slopes of Mount Kilimanjaro with the snow-capped summit behind",
    tagline: "Kilimanjaro, Zanzibar and the Serengeti",
    intro: "Flights from the UK to Dar es Salaam, for family visits, business and onward trips across Tanzania.",
    facts: { capital: "Dodoma", currency: "Tanzanian shilling (TZS)", language: "Swahili and English" },
    contentReady: true,
  },
  {
    slug: "zimbabwe",
    name: "Zimbabwe",
    iso: "ZW",
    airports: ["HRE"],
    image: "/images/destinations/zimbabwe.jpg",
    imageAlt: "Aerial view of Victoria Falls plunging into the Zambezi gorge",
    tagline: "Harare and the mighty Victoria Falls",
    intro: "Flights from the UK to Harare, for trips home, family occasions and travel across Zimbabwe.",
    facts: { capital: "Harare", currency: "Zimbabwe Gold (ZiG) and US dollar", language: "English, Shona and Ndebele, among others" },
    contentReady: true,
  },
  {
    slug: "egypt",
    name: "Egypt",
    iso: "EG",
    airports: ["CAI"],
    image: "/images/holidays/destinations/egypt.jpg",
    imageAlt: "The Pyramids of Giza under a clear blue sky",
    tagline: "Cairo, the pyramids and the Nile",
    intro: "Flights from the UK to Cairo, for history, family visits and connections across North Africa.",
    facts: { capital: "Cairo", currency: "Egyptian pound (EGP)", language: "Arabic" },
    contentReady: true,
  },
  {
    slug: "morocco",
    name: "Morocco",
    iso: "MA",
    airports: ["CMN"],
    image: "/images/holidays/destinations/morocco.jpg",
    imageAlt: "Blue-washed houses of Chefchaouen climbing a green hillside in Morocco",
    tagline: "Casablanca, souks and the Atlas Mountains",
    intro: "Flights from the UK to Casablanca, for city breaks, family visits and travel across Morocco.",
    facts: { capital: "Rabat", currency: "Moroccan dirham (MAD)", language: "Arabic and Tamazight" },
    contentReady: true,
  },
  // ---------- Worldwide ----------
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    iso: "AE",
    airports: ["DXB"],
    tagline: "Dubai sunshine and easy stopovers",
    image: "/images/destinations/dubai.jpg",
    imageAlt: "The Dubai skyline and Burj Khalifa silhouetted at sunset over the water",
    intro: "Flights from the UK to Dubai, for winter sun, family visits and stopovers on longer journeys.",
    facts: { capital: "Abu Dhabi", currency: "UAE dirham (AED)", language: "Arabic" },
    contentReady: true,
  },
  {
    slug: "pakistan",
    name: "Pakistan",
    iso: "PK",
    airports: ["ISB", "LHE"],
    tagline: "Islamabad, Lahore and family celebrations",
    image: "/images/destinations/islamabad.jpg",
    imageAlt: "The Faisal Mosque and one of its minarets in Islamabad",
    intro: "Flights from the UK to Islamabad and Lahore, for Eid, weddings and visiting family.",
    facts: { capital: "Islamabad", currency: "Pakistani rupee (PKR)", language: "Urdu and English" },
    contentReady: true,
  },
  {
    slug: "india",
    name: "India",
    iso: "IN",
    airports: ["DEL", "BOM"],
    tagline: "Delhi, Mumbai and festival seasons",
    image: "/images/destinations/delhi.jpg",
    imageAlt: "India Gate in New Delhi under a pink evening sky",
    intro: "Flights from the UK to Delhi and Mumbai, for family visits, festivals, business and holidays.",
    facts: { capital: "New Delhi", currency: "Indian rupee (INR)", language: "Hindi and English" },
    contentReady: true,
  },
  {
    slug: "united-states",
    name: "United States",
    iso: "US",
    airports: ["JFK"],
    tagline: "New York city breaks and beyond",
    image: "/images/destinations/new-york.jpg",
    imageAlt: "Lower Manhattan and the Brooklyn Bridge in New York",
    intro: "Flights from the UK to New York, for city breaks, business trips and visiting friends and family.",
    facts: { capital: "Washington, D.C.", currency: "US dollar (USD)", language: "English" },
    contentReady: true,
  },
  {
    slug: "canada",
    name: "Canada",
    iso: "CA",
    airports: ["YYZ"],
    tagline: "Toronto, family visits and big-city life",
    image: "/images/destinations/toronto.jpg",
    imageAlt: "The Toronto skyline and CN Tower across Lake Ontario at sunset",
    intro: "Flights from the UK to Toronto, for family visits, study and travel across Canada.",
    facts: { capital: "Ottawa", currency: "Canadian dollar (CAD)", language: "English and French" },
    contentReady: true,
  },
  {
    slug: "thailand",
    name: "Thailand",
    iso: "TH",
    airports: ["BKK"],
    tagline: "Bangkok, islands and street food",
    image: "/images/destinations/bangkok.jpg",
    imageAlt: "Wat Arun temple on the Chao Phraya River in Bangkok",
    intro: "Flights from the UK to Bangkok, for beaches, city breaks and onward trips across South East Asia.",
    facts: { capital: "Bangkok", currency: "Thai baht (THB)", language: "Thai" },
    contentReady: true,
  },
];

export const countryBySlug = (slug: string) => countries.find((c) => c.slug === slug);

/** The country page an airport belongs to, if we have one. */
export const countryForAirport = (code: string) => countries.find((c) => c.airports.includes(code));

export const countryAirports = (c: Country): Airport[] =>
  c.airports.map((code) => allAirports.find((a) => a.code === code)).filter((a): a is Airport => Boolean(a));

export const countryRegion = (c: Country): Region | undefined => regionOf(countryAirports(c)[0]);

/**
 * Two separate country journeys (8 Dec 2026):
 * - countryPath: the FLIGHT page, /flights-to/<slug> (routes, airports, airlines, fares, flight FAQs). Formerly
 *   /destinations/<slug>, which now 308s here (next.config.ts) so its search visibility carries over.
 * - holidayPath: the HOLIDAY page, /holidays/destinations/<slug> (experiences, itineraries, where to stay).
 */
export const countryPath = (c: Pick<Country, "slug">) => `/flights-to/${c.slug}`;
export const holidayPath = (c: Pick<Country, "slug">) => `/holidays/destinations/${c.slug}`;

/** Travel guide sections (H3 each) for a country page, from src/data/country-guides.ts. */
export const guideFor = (c: Country): ContentSection[] => countryGuides[c.slug]?.sections ?? [];

/** Country FAQs (accordion + FAQPage JSON-LD), from src/data/country-guides.ts. */
export const faqsFor = (c: Country): Faq[] => countryGuides[c.slug]?.faqs ?? [];

/** Unique meta description for a country page (120–160 characters). */
export const descriptionFor = (c: Country): string | undefined => countryGuides[c.slug]?.description;

/** Indexed only when it is marked ready AND has a written guide (never a page without content). */
export const isIndexable = (c: Country) => c.contentReady && Boolean(countryGuides[c.slug]?.sections.length);
