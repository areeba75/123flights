import type { DestinationHighlight } from "@/components/africa/RouteExplorer";
import { siteConfig } from "@/config/site";
import { africaWhyBook } from "@/data/africa-landing";
import { allAirports, caribbeanAirports, ukAirports, type Airport } from "@/data/airports";
import { airlineGuides } from "@/data/airline-guides";
import { countries, countryForAirport, countryPath, type Faq } from "@/data/countries";
import type { CountryMood, ExplorePhoto, PhotoCredit } from "@/data/country-explore";
import { explorePhotos } from "@/data/explore-photos";

/**
 * Paid-ads landing pages at the URLs the running Google/Meta campaigns use (8 Dec 2026):
 *   /ethiopian-airline  ·  /flights-to-caribbean   (/flight-to-africa shows the /flights-to-africa page)
 * One template, src/components/campaign/CampaignLanding.tsx. Content rules as for /flights-to-africa (CLAUDE.md):
 * no fares, schedules, journey times, guarantees, reviews or accreditation claims. Routes come ONLY from the airline
 * guides (src/data/airline-guides, with sources); every other destination is "ask us". 123Flights is an independent
 * travel agency: the Ethiopian page says so and never presents itself as the airline.
 */
export type CampaignCard = {
  key: string;
  title: string;
  /** Airport codes shown on the card; the first one is prefilled by its quote button. */
  airports: Airport[];
  /** ISO 3166 alpha-2 for the flag. */
  iso?: string;
  image?: string;
  imageAlt?: string;
  /** Required for CC BY / BY-SA photos (Wikimedia Commons via src/data/explore-photos.ts): shown under the grid. */
  credit?: PhotoCredit;
  /** Small label: "Nonstop from Heathrow", "Via Addis Ababa", "Ask us". From verified guide data only. */
  tag: string;
  line: string;
  /** Optional deeper link (a flight country page). */
  link?: { href: string; label: string };
};

export type CampaignLanding = {
  path: string;
  analyticsId: string;
  formId: string;
  /** Page <title> (layout adds " | 123Flights") and meta description. */
  title: string;
  description: string;
  /** Ads-only duplicates are noindex (the indexed page for the topic is elsewhere). */
  noindex?: boolean;
  crumbs: { name: string; path: string }[];
  /**
   * Visual character (8 Dec 2026), same brand: "airline" = premium navy (Ethiopian), "beach" = ocean/tropical
   * (Caribbean). `mood` tints the destination section ([data-mood] tokens in globals.css, AA-checked).
   */
  theme: "airline" | "beach";
  mood: CountryMood;
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    /** Short intro for phones, so the form starts on the first screen. */
    lead: string;
    image: string;
    imageAlt: string;
    badges: string[];
    /** Route strip on desktop, e.g. UK → ADD → Africa. */
    journey: { code: string; label: string }[];
    note?: string;
  };
  form: { heading: string; airline?: string; cabinHint?: string };
  destinations: { eyebrow: string; title: string; intro: string; listLabel: string; cards: CampaignCard[] };
  highlights?: {
    eyebrow: string;
    title: string;
    intro: string;
    image: string;
    imageAlt: string;
    groups: { title: string; items: string[] }[];
    link?: { href: string; label: string; external?: boolean };
  };
  explorer: { title: string; intro: string; origins: Airport[]; destinations: Airport[] };
  why: { title: string; text: string }[];
  airlines?: { title: string; intro: string; items: { slug: string; line: string }[] };
  guide: { title: string; items: { title: string; text: string; govuk?: boolean }[] };
  crossLink?: { title: string; text: string; href: string; label: string };
  faqTitle: string;
  faqs: Faq[];
  final: { title: string; text: string; image: string; imageCredit?: PhotoCredit };
  sticky: string;
};

const byCode = (code: string) => allAirports.find((a) => a.code === code)!;

// ---------------------------------------------------------------- Ethiopian Airlines
const et = airlineGuides.find((g) => g.slug === "ethiopian-airlines")!;
const etRoutePhotos: Partial<Record<string, Pick<ExplorePhoto, "src" | "alt" | "credit">>> = {
  ABV: explorePhotos["nigeria/zuma"],
  ZNZ: explorePhotos["tanzania/nungwi"],
  EBB: {
    src: "/images/destinations/explore/route-entebbe-lake-victoria.jpg",
    alt: "The Lake Victoria shore at Entebbe Botanical Gardens",
    credit: {
      author: "Rcdwealth",
      licence: "CC BY 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Beach_within_Botanical_Garden,_Entebbe,_Uganda.jpg",
      title: "Beach within Botanical Garden, Entebbe, Uganda",
    },
  },
  FIH: {
    src: "/images/destinations/explore/route-kinshasa-boulevard.jpg",
    alt: "Boulevard du 30 Juin in central Kinshasa",
    credit: {
      author: "Cedrick ngalula",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kinshasa_-_Boulevard_du_30_juin.jpg",
      title: "Kinshasa – Boulevard du 30 juin",
    },
  },
  HRE: {
    src: "/images/destinations/explore/route-harare-skyline.jpg",
    alt: "The Harare skyline seen above the city trees",
    credit: {
      author: "Macvivo",
      licence: "CC BY-SA 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Harare_Skyline.jpg",
      title: "Harare Skyline",
    },
  },
};

// One card per destination, keeping the FIRST route listed (e.g. LHR → ADD nonstop, not the MAN "confirm" entry).
const etRoutes = et.routes.filter((r, i) => et.routes.findIndex((x) => x.to === r.to) === i);
const etCards: CampaignCard[] = etRoutes.map((r) => {
  const airport = byCode(r.to);
  const country = countryForAirport(r.to) ?? countries.find((c) => c.name === r.country);
  const photo = etRoutePhotos[r.to];
  const tag =
    r.kind === "direct" ? `Nonstop from ${r.from === "LHR" ? "Heathrow" : r.from}` : r.kind === "connecting" ? `Via ${byCode(r.via!).city}` : "Ask us";
  return {
    key: r.to,
    title: r.city,
    airports: [airport],
    iso: country?.iso,
    image: photo?.src ?? country?.image,
    imageAlt: photo?.alt ?? country?.imageAlt,
    credit: photo?.credit,
    tag,
    line: r.line,
    link: country ? { href: countryPath(country), label: `Flights to ${country.name}` } : undefined,
  };
});

export const ethiopianLanding: CampaignLanding = {
  path: "/ethiopian-airline",
  analyticsId: "ethiopian",
  formId: "ethiopian-quote",
  title: "Fly Ethiopian Airlines to Africa | Free Quote",
  description:
    "Request Ethiopian Airlines flights from London Heathrow and Manchester via Addis Ababa to Lagos, Accra, Entebbe, Zanzibar and more. Free, no-obligation quote.",
  noindex: true,
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Ethiopian Airlines flights", path: "/ethiopian-airline" },
  ],
  theme: "airline",
  mood: "royal",
  hero: {
    eyebrow: "Ethiopian Airlines from the UK",
    title: "Fly Ethiopian Airlines",
    accent: "to Africa",
    intro:
      "From London Heathrow and Manchester to Addis Ababa, then onward to Lagos, Accra, Entebbe, Zanzibar and more. Tell us your dates and we'll check Ethiopian Airlines options for you.",
    lead: "From Heathrow and Manchester via Addis Ababa to Lagos, Accra, Entebbe and more.",
    image: et.hero.image.src,
    imageAlt: et.hero.image.alt,
    badges: ["Free, no-obligation quote", "Economy and Cloud Nine business class", `Call ${siteConfig.contact.phone}`],
    journey: et.journey ?? [],
    note: "123Flights is an independent UK travel agency, not Ethiopian Airlines.",
  },
  form: {
    heading: "Get your Ethiopian Airlines quote",
    airline: "Ethiopian Airlines",
    cabinHint: "Ethiopian's long-haul cabins: Economy and Cloud Nine (business class).",
  },
  destinations: {
    eyebrow: "Where Ethiopian flies",
    title: "Popular Ethiopian Airlines destinations",
    intro: "Most journeys connect in Addis Ababa. Pick a city to start your quote, or ask us about any other city on Ethiopian's network.",
    listLabel: "Popular Ethiopian Airlines destinations",
    cards: etCards,
  },
  highlights: {
    eyebrow: "On board",
    title: "Cabins, baggage and your connection",
    intro: et.onboard.intro,
    image: et.onboard.image?.src ?? "/images/airline-deals/ethiopian-airlines/flight.jpg",
    imageAlt: et.onboard.image?.alt ?? "An Ethiopian Airlines aircraft in flight",
    groups: [
      { title: "Cabins", items: et.onboard.cabins.map((c) => `${c.name}: ${c.text}`) },
      { title: "Baggage", items: et.fares.baggage },
    ],
    link: { href: "/airline-deals/ethiopian-airlines", label: "Read our full Ethiopian Airlines guide" },
  },
  explorer: {
    title: "Explore Ethiopian Airlines routes from the UK",
    intro: "Pick your UK airport, then request a personalised quote for your destination and dates.",
    origins: et.ukAirports.map((u) => byCode(u.code)),
    destinations: etCards.map((c) => c.airports[0]),
  },
  why: africaWhyBook,
  guide: {
    title: et.guide.title,
    items: [
      ...et.guide.points,
      {
        title: "Travel documents and entry requirements",
        text: "Entry and transit rules depend on your passport and destination and can change. Check the GOV.UK foreign travel advice for each country, and your airline's requirements, before you travel.",
        govuk: true,
      },
    ],
  },
  crossLink: {
    title: "Comparing other airlines too?",
    text: "We can quote Ethiopian alongside other airlines flying to Africa.",
    href: "/flights-to-africa",
    label: "Flights to Africa",
  },
  faqTitle: "Ethiopian Airlines flights: your questions",
  faqs: [
    ...et.faqs,
    {
      q: "Is 123Flights part of Ethiopian Airlines?",
      a: "No. 123Flights is an independent UK travel agency. We compare Ethiopian Airlines and other airlines for your route and dates, and explain the fare before anything is booked.",
    },
  ],
  final: {
    title: "Ready to fly with Ethiopian Airlines?",
    text: "Tell us where and when you'd like to travel, and our UK team will check Ethiopian Airlines options for your journey.",
    image: "/images/destinations/ethiopia.jpg",
  },
  sticky: "Ethiopian Airlines flights",
};

// ---------------------------------------------------------------- Caribbean
export const caribbeanDestinationHighlights: Partial<Record<string, readonly DestinationHighlight[]>> = {
  BGI: [{ label: "Bathsheba", icon: "coast" }, { label: "West coast beaches", icon: "coast" }, { label: "Bridgetown", icon: "city" }],
  ANU: [{ label: "Turner Beach", icon: "coast" }, { label: "Nelson's Dockyard", icon: "culture" }, { label: "Shirley Heights", icon: "mountain" }],
  MBJ: [{ label: "Doctor's Cave Beach", icon: "coast" }, { label: "Rose Hall", icon: "culture" }, { label: "Hip Strip", icon: "city" }],
  KIN: [{ label: "Bob Marley Museum", icon: "culture" }, { label: "Devon House", icon: "culture" }, { label: "Blue Mountains", icon: "mountain" }],
  UVF: [{ label: "The Pitons", icon: "mountain" }, { label: "Rainforest", icon: "nature" }, { label: "Sheltered bays", icon: "coast" }],
  POS: [{ label: "Carnival", icon: "culture" }, { label: "Queen's Park Savannah", icon: "nature" }, { label: "City waterfront", icon: "coast" }],
  TAB: [{ label: "Store Bay", icon: "coast" }, { label: "Buccoo Reef", icon: "wildlife" }, { label: "Main Ridge rainforest", icon: "nature" }],
  GND: [{ label: "Grand Anse Beach", icon: "coast" }, { label: "Waterfalls", icon: "nature" }, { label: "Spice estates", icon: "culture" }],
  SKB: [{ label: "Frigate Bay", icon: "coast" }, { label: "Brimstone Hill Fortress", icon: "culture" }, { label: "Scenic Railway", icon: "nature" }],
};

const isl = (code: string) => caribbeanAirports.find((a) => a.code === code)!;
/** Island card with its checked Commons photo (licence + credit in src/data/explore-photos.ts, docs/image-credits.md). */
function island(key: string, title: string, iso: string, codes: string[], photoId: keyof typeof explorePhotos, tag: string, line: string): CampaignCard {
  const photo: ExplorePhoto = explorePhotos[photoId];
  return { key, title, iso, airports: codes.map(isl), image: photo.src, imageAlt: photo.alt, credit: photo.credit, tag, line };
}
// Virgin Atlantic's guide lists LHR → BGI as nonstop (sourced). Every other island: "Ask us".
const virginBgi = airlineGuides.find((g) => g.slug === "virgin-atlantic")?.routes.some((r) => r.to === "BGI" && r.kind === "direct");

export const portOfSpainPhoto = {
  src: "/images/destinations/explore/caribbean-port-of-spain-waterfront.jpg",
  credit: {
    author: "DizzyNN",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Port_of_Spain_Waterfront.jpg",
    title: "Port of Spain Waterfront",
  },
};

export const caribbeanLanding: CampaignLanding = {
  path: "/flights-to-caribbean",
  analyticsId: "caribbean",
  formId: "caribbean-quote",
  title: "Flights to the Caribbean from the UK",
  description:
    "Request flights from the UK to Barbados, Antigua, Jamaica, St Lucia, Trinidad and Tobago, Grenada and more. Tell our UK travel team your dates for a free quote.",
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Flights", path: "/flights" },
    { name: "Flights to the Caribbean", path: "/flights-to-caribbean" },
  ],
  theme: "beach",
  mood: "ocean",
  hero: {
    eyebrow: "Caribbean flights from the UK",
    title: "Flights to the Caribbean",
    accent: "from the UK",
    intro:
      "Barbados, Antigua, Jamaica, St Lucia and more. Tell us your island and travel dates, and our UK travel team will find flight options for you.",
    lead: "Barbados, Antigua, Jamaica, St Lucia and more, from UK airports.",
    image: explorePhotos["caribbean/grenada"].src,
    imageAlt: explorePhotos["caribbean/grenada"].alt,
    badges: ["Free, no-obligation quote", "Nonstop and connecting options", `Call ${siteConfig.contact.phone}`],
    journey: [
      { code: "BGI", label: "Barbados" },
      { code: "ANU", label: "Antigua" },
      { code: "GND", label: "Grenada" },
    ],
  },
  form: { heading: "Get your free Caribbean flight quote" },
  destinations: {
    eyebrow: "Popular islands",
    title: "Where in the Caribbean are you flying?",
    intro: "Choose an island to start your quote. Flying somewhere else in the Caribbean? Just type it in the form.",
    listLabel: "Popular Caribbean destinations",
    cards: [
      island("bb", "Barbados", "BB", ["BGI"], "caribbean/barbados", virginBgi ? "Nonstop from Heathrow" : "Ask us", "Calm west-coast beaches and the wild Atlantic shore at Bathsheba."),
      island("ag", "Antigua", "AG", ["ANU"], "caribbean/antigua", "Ask us", "Sandy bays, clear water and historic English Harbour."),
      island("jm", "Jamaica", "JM", ["MBJ", "KIN"], "caribbean/jamaica", "Ask us", "Dunn's River Falls, Montego Bay and Kingston's music."),
      island("lc", "St Lucia", "LC", ["UVF"], "caribbean/stlucia", "Ask us", "The Pitons, rainforest and quiet bays."),
      island("tt", "Trinidad and Tobago", "TT", ["POS", "TAB"], "caribbean/tobago", "Ask us", "Carnival in Trinidad, reefs and bays on Tobago."),
      island("gd", "Grenada", "GD", ["GND"], "caribbean/grenada", "Ask us", "The Spice Isle: waterfalls and Grand Anse beach."),
      island("kn", "St Kitts and Nevis", "KN", ["SKB"], "caribbean/stkitts", "Ask us", "Frigate Bay's beaches and the Brimstone Hill fortress."),
    ],
  },
  explorer: {
    title: "Explore Caribbean flights from your UK airport",
    intro: "Pick an arrival airport for your island. Add a UK departure here or fill it in on the quote form.",
    origins: ukAirports,
    destinations: caribbeanAirports,
  },
  why: [
    { title: "A quote for your island", text: "Tell us where you are going and when. Our UK team will compare options for your dates." },
    { title: "Help with connections", text: "Tell us if you prefer a nonstop flight or need an onward connection." },
    { title: "Room for the whole family", text: "Include children, infants and any baggage or accessibility needs in your enquiry." },
    { title: "Know what is included", text: "We confirm the fare, baggage and conditions with you before you decide." },
  ],
  airlines: {
    title: "Airlines flying to the Caribbean",
    intro: "Examples of airlines we can quote. Not every airline flies every route; we confirm the options for your dates.",
    items: [
      { slug: "virgin-atlantic", line: "Barbados nonstop from Heathrow, plus other Caribbean routes." },
      { slug: "british-airways", line: "Ask about options from London for your island." },
      { slug: "american-airlines", line: "Ask about connecting options through the United States." },
      { slug: "delta-air-lines", line: "Ask about connecting options through the United States." },
    ],
  },
  guide: {
    title: "Planning your flight to the Caribbean",
    items: [
      {
        title: "Choosing your UK airport",
        text: "Tell us which UK airports you can reach. We can compare departure options for your island and dates.",
      },
      {
        title: "Nonstop, island-hopping or via the USA",
        text: "Some islands have nonstop flights from the UK; others connect through another island or a US hub such as Miami. We can quote both, and keep your journey on one ticket where possible.",
      },
      {
        title: "When to go",
        text: "Weather varies by island and month. Share your preferred dates and any flexibility when you ask for a quote.",
      },
      {
        title: "Planning around school holidays",
        text: "Tell us your school holiday dates and whether you can travel a day or two either side. We can check nearby dates in the same enquiry.",
      },
      {
        title: "Baggage",
        text: "Baggage allowances depend on the airline, the route and the fare type. Tell us what you need to carry and we'll confirm the allowance with your quote before you book.",
      },
      {
        title: "Travel documents and entry requirements",
        text: "Entry rules are different for every island and can change. Check the GOV.UK foreign travel advice for the country you are visiting, and your airline's requirements, well before you travel.",
        govuk: true,
      },
    ],
  },
  crossLink: {
    title: "Want a hotel too?",
    text: "Our holiday team can plan flights, hotels and transfers together.",
    href: "/holidays#holiday-form",
    label: "Plan a Caribbean holiday",
  },
  faqTitle: "Flights to the Caribbean: your questions",
  faqs: [
    {
      q: "Which Caribbean islands can I request flights to?",
      a: "Any of them. Barbados, Antigua, Jamaica, St Lucia, Trinidad and Tobago, Grenada and St Kitts are popular; type any other island or city into the form.",
    },
    {
      q: "Which UK airports can I depart from?",
      a: "You can ask about flights from any UK airport. Tell us which airports suit you and we'll compare the options for your island and dates.",
    },
    {
      q: "Are there direct flights to the Caribbean?",
      a: "Some islands, such as Barbados, have nonstop flights from London; others connect. Tell us if you prefer a direct flight and we'll check the nonstop options alongside connecting journeys.",
    },
    {
      q: "Can you add a hotel to my Caribbean flights?",
      a: "Yes. Mention it in the additional requirements box, or use our holiday enquiry form and our holiday team will send ideas for flights and hotels together.",
    },
    {
      q: "Can I request a family or group quotation?",
      a: "Yes. Enter the number of adults, children and infants in the form. For larger groups, mention the group size in the additional requirements box or call our team.",
    },
    {
      q: "Do flight prices change?",
      a: "Yes. Airfares change with demand and availability, so we confirm the current price for your exact dates in your quote before you book.",
    },
  ],
  final: {
    title: "Ready for the Caribbean?",
    text: "Tell us your island and travel dates, and our UK team will help you find flight options for your trip.",
    image: explorePhotos["caribbean/grenada"].src,
    imageCredit: explorePhotos["caribbean/grenada"].credit,
  },
  sticky: "Caribbean flights",
};

