import { allAirports, regionOf, type Airport, type Region } from "@/data/airports";

/**
 * Country landing pages: /destinations/[slug] ("Flights to Nigeria from the UK").
 * Typed here so Sanity can replace it later (CLAUDE.md "Code conventions").
 *
 * SEO: a page is only indexed (and listed in sitemap.ts) once `contentReady: true`. Until then it is
 * `noindex`, because placeholder or near-duplicate text across 16 pages would hurt rankings. To publish
 * a country: replace `content` and `faqs` with real, checked copy (no invented facts, no "cheapest"
 * claims, CLAUDE.md rule 4), check the `intro`, then set `contentReady: true`.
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
  /** Long-form travel guide (H3 per section). TODO(content): dummy until the client supplies copy. */
  content?: ContentSection[];
  /** TODO(content): dummy until real Q&As are written. Shown as FAQ accordion + FAQPage JSON-LD. */
  faqs?: Faq[];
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
    contentReady: false,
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
    contentReady: false,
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
    contentReady: false,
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
    contentReady: false,
  },
  {
    slug: "ethiopia",
    name: "Ethiopia",
    iso: "ET",
    airports: ["ADD"],
    image: "/images/destinations/ethiopia.jpg",
    tagline: "Addis Ababa, highlands and ancient history",
    intro: "Flights from the UK to Addis Ababa, for visits home, business trips and journeys across East Africa.",
    facts: { capital: "Addis Ababa", currency: "Ethiopian birr (ETB)", language: "Amharic" },
    contentReady: false,
  },
  {
    slug: "uganda",
    name: "Uganda",
    iso: "UG",
    airports: ["EBB"],
    image: "/images/destinations/uganda.jpg",
    tagline: "Kampala, the Nile and national parks",
    intro: "Flights from the UK to Entebbe, the international airport for Kampala and the rest of Uganda.",
    facts: { capital: "Kampala", currency: "Ugandan shilling (UGX)", language: "English and Swahili" },
    contentReady: false,
  },
  {
    slug: "tanzania",
    name: "Tanzania",
    iso: "TZ",
    airports: ["DAR"],
    image: "/images/destinations/tanzania.jpg",
    tagline: "Kilimanjaro, Zanzibar and the Serengeti",
    intro: "Flights from the UK to Dar es Salaam, for family visits, business and onward trips across Tanzania.",
    facts: { capital: "Dodoma", currency: "Tanzanian shilling (TZS)", language: "Swahili and English" },
    contentReady: false,
  },
  {
    slug: "zimbabwe",
    name: "Zimbabwe",
    iso: "ZW",
    airports: ["HRE"],
    image: "/images/destinations/zimbabwe.jpg",
    tagline: "Harare and the mighty Victoria Falls",
    intro: "Flights from the UK to Harare, for trips home, family occasions and travel across Zimbabwe.",
    facts: { capital: "Harare", currency: "Zimbabwe Gold (ZiG) and US dollar", language: "English, Shona and Ndebele, among others" },
    contentReady: false,
  },
  {
    slug: "egypt",
    name: "Egypt",
    iso: "EG",
    airports: ["CAI"],
    image: "/images/holidays/destinations/egypt.jpg",
    tagline: "Cairo, the pyramids and the Nile",
    intro: "Flights from the UK to Cairo, for history, family visits and connections across North Africa.",
    facts: { capital: "Cairo", currency: "Egyptian pound (EGP)", language: "Arabic" },
    contentReady: false,
  },
  {
    slug: "morocco",
    name: "Morocco",
    iso: "MA",
    airports: ["CMN"],
    image: "/images/holidays/destinations/morocco.jpg",
    tagline: "Casablanca, souks and the Atlas Mountains",
    intro: "Flights from the UK to Casablanca, for city breaks, family visits and travel across Morocco.",
    facts: { capital: "Rabat", currency: "Moroccan dirham (MAD)", language: "Arabic and Tamazight" },
    contentReady: false,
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
    contentReady: false,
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
    contentReady: false,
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
    contentReady: false,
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
    contentReady: false,
  },
  {
    slug: "canada",
    name: "Canada",
    iso: "CA",
    airports: ["YYZ"],
    tagline: "Toronto, family visits and big-city life",
    image: "/images/destinations/toronto.jpg",
    intro: "Flights from the UK to Toronto, for family visits, study and travel across Canada.",
    facts: { capital: "Ottawa", currency: "Canadian dollar (CAD)", language: "English and French" },
    contentReady: false,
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
    contentReady: false,
  },
];

export const countryBySlug = (slug: string) => countries.find((c) => c.slug === slug);

/** The country page an airport belongs to, if we have one. */
export const countryForAirport = (code: string) => countries.find((c) => c.airports.includes(code));

export const countryAirports = (c: Country): Airport[] =>
  c.airports.map((code) => allAirports.find((a) => a.code === code)).filter((a): a is Airport => Boolean(a));

export const countryRegion = (c: Country): Region | undefined => regionOf(countryAirports(c)[0]);

export const countryPath = (c: Country) => `/destinations/${c.slug}`;

// ---------------------------------------------------------------------------------------------
// TODO(content): DUMMY guide and FAQs, used until a country has its own `content` / `faqs`.
// Every line says "Placeholder" so it can never be mistaken for real advice.
// ---------------------------------------------------------------------------------------------

export function guideFor(c: Country): ContentSection[] {
  if (c.content?.length) return c.content;
  const cities = countryAirports(c).map((a) => a.city);
  const cityList = cities.length > 1 ? `${cities.slice(0, -1).join(", ")} and ${cities.at(-1)}` : cities[0];
  return [
    {
      heading: `Flights from the UK to ${c.name}`,
      paragraphs: [
        `Placeholder: an overview of flying from the UK to ${c.name}: which UK airports have flights to ${cityList}, whether routes are direct or connect through a hub, and how long the journey usually takes.`,
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet.",
      ],
    },
    {
      heading: `Best time to fly to ${c.name}`,
      paragraphs: [
        `Placeholder: weather and seasons in ${c.name}, festivals and holidays, and the busy periods (such as Christmas and school holidays) when fares from the UK tend to rise.`,
        "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper.",
      ],
    },
    {
      heading: `Visiting family in ${c.name}`,
      paragraphs: [
        "Placeholder: tips for travellers going home or visiting relatives: booking early for peak dates, travelling with children, and longer stays.",
      ],
      points: [
        "Placeholder point: plan peak-season trips early.",
        "Placeholder point: check baggage allowances if you are taking gifts.",
        "Placeholder point: tell us the ages of any children travelling.",
      ],
    },
    {
      heading: "Passports, visas and travel advice",
      paragraphs: [
        `Placeholder: a reminder to check entry requirements and travel advice for ${c.name} on GOV.UK before travelling, and that passport validity rules vary.`,
      ],
    },
    {
      heading: `Getting around ${c.name}`,
      paragraphs: [
        `Placeholder: getting from the airport to the city, domestic connections within ${c.name}, and local transport tips.`,
        "Cras mattis consectetur purus sit amet fermentum. Maecenas faucibus mollis interdum.",
      ],
    },
  ];
}

export function faqsFor(c: Country): Faq[] {
  if (c.faqs?.length) return c.faqs;
  const main = countryAirports(c)[0]?.city ?? c.name;
  return [
    {
      q: `How long is the flight from London to ${main}?`,
      a: "Placeholder answer: typical journey times for direct and connecting flights, confirmed with your quote.",
    },
    {
      q: `Are there direct flights from the UK to ${c.name}?`,
      a: "Placeholder answer: which routes are usually direct and which connect, and which UK airports they leave from.",
    },
    {
      q: `When are flights to ${c.name} usually cheapest?`,
      a: "Placeholder answer: quieter travel months versus peak periods. Fares change daily, so we check prices for your dates.",
    },
    {
      q: `Can 123Flights quote flights to anywhere in ${c.name}?`,
      a: `Placeholder answer: yes, tell us where you are going and our UK team will quote flights to ${c.name}, including connections.`,
    },
  ];
}
