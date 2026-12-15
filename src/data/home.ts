import { siteConfig } from "@/config/site";
import { explorePhotos } from "@/data/explore-photos";
import type { ExplorePhoto } from "@/data/country-explore";
import { tripInterestHref } from "@/data/trip-interests";

// Homepage content. Kept out of components so Sanity can replace it (Phase 5).

/**
 * Hero background slideshow. Each slide changes the giant route code (LHR → LOS …) and, once
 * supplied, the photo. TODO: set `image` to each city's wide crop from the photo brief
 * (e.g. /images/destinations/lagos-wide.jpg). Slides without an image reuse the default hero photo
 * with a different pan, so the slideshow still moves today.
 */
export type HeroSlide = { code: string; city: string; country: string; image?: string; alt?: string };

export const defaultHeroImage = "/images/hero-africa.png";

/**
 * Homepage hero promotional banners (4 Dec 2026, client: replaces the background video). Rendered by
 * HeroBanners (src/components/home/HeroBanners.tsx); add, reorder or switch off campaigns here only.
 *
 * Images: public/images/hero/<name>-desktop.webp (wide, ~1600 px, ≤ 250 KB) and <name>-mobile.webp
 * (portrait 3:4 crop). Sources supplied by the client in public/bg/. To replace a campaign photo, overwrite
 * both files (same names) or point `desktop`/`mobile` at new ones and update width/height. Never use a
 * screenshot of a finished banner: headline, price and button are real HTML.
 *
 * Promo card: see HeroPromo below (live fares only; never a typed price).
 */
export type HeroBanner = {
  id: string;
  active: boolean;
  image: {
    desktop: { src: string; width: number; height: number };
    mobile: { src: string; width: number; height: number };
    alt: string;
    /** CSS object-position for the desktop crop (keeps the subject right of the headline). */
    position?: string;
  };
  label: string;
  /** Headline: first line white, `highlight` on the second line in lime. */
  headline: string;
  highlight: string;
  description: string;
  /**
   * Offers that rotate INSIDE the floating promo card while this slide is showing (usually 3; ~4 s each).
   * See HeroPromo. The card resets to the first offer whenever the slide changes.
   */
  featuredOffers: HeroPromo[];
  cta: { label: string; href: string };
};

/**
 * Promo card content for one hero slide (4 Dec 2026). Prices are NEVER typed here: the card shows the cheapest
 * LIVE economy fare on `route` (src/data/offers.ts via getLiveOffers, so expired fares never show), resolved on the
 * server in src/lib/hero-promo.ts. If no live fare matches, the card shows `fallback` (no price, "Get a quote").
 * Sanity later: a `heroPromo` object on each banner with the same fields (route = two airport references).
 */
export type HeroPromo = {
  /** Small label, e.g. "Featured deal", "Popular fare". */
  label: string;
  /** Route to feature; `from` optional (any UK airport). */
  route?: { from?: string; to: string };
  /** CTA text when a fare is shown (links to that fare's page), e.g. "View fare". */
  cta: string;
  /** Destination offer shown when there is no live fare for `route` (or no route): no price, enquiry CTA. */
  fallback: { title: string; subtitle: string; icon?: "city" | "beach" | "heart" | "globe"; cta: { label: string; href: string } };
};

export const heroBanners: HeroBanner[] = [
  {
    id: "europe",
    active: true,
    image: {
      desktop: { src: "/images/hero/europe-desktop.webp", width: 1584, height: 672 },
      mobile: { src: "/images/hero/europe-mobile.webp", width: 504, height: 672 },
      alt: "A collage of European scenes: a Paris riverside with the Eiffel Tower, a market square, Alpine meadows and a Venice canal",
      position: "center",
    },
    label: "Trending European escapes",
    headline: "Explore Europe",
    highlight: "in style",
    description: "City breaks, scenic getaways and unforgettable holidays from the UK.",
    featuredOffers: [
      { label: "Featured escape", cta: "Get a quote", fallback: { title: "Paris & Amsterdam city breaks", subtitle: "Galleries, canals and cafés, a short hop from the UK.", icon: "city", cta: { label: "Get a quote", href: tripInterestHref("paris-amsterdam") } } },
      { label: "Featured escape", cta: "Get a quote", fallback: { title: "Rome & Venice escapes", subtitle: "Ancient wonders, gondolas and Italian food.", icon: "city", cta: { label: "Get a quote", href: tripInterestHref("rome-venice") } } },
      { label: "Featured escape", cta: "Get a quote", fallback: { title: "Barcelona & Málaga holidays", subtitle: "Beaches, tapas and Mediterranean sunshine.", icon: "beach", cta: { label: "Get a quote", href: tripInterestHref("barcelona-malaga") } } },
    ],
    cta: { label: "Plan a Europe escape", href: tripInterestHref("europe") },
  },
  {
    id: "honeymoon",
    active: true,
    image: {
      desktop: { src: "/images/hero/honeymoon-desktop.webp", width: 1584, height: 672 },
      mobile: { src: "/images/hero/honeymoon-mobile.webp", width: 504, height: 672 },
      alt: "A couple watching the sunset from a resort terrace above a turquoise pool and the sea",
      position: "center",
    },
    label: "Romantic honeymoon escapes",
    headline: "Fall in love",
    highlight: "with your next escape",
    description: "Luxury honeymoon breaks, sunset stays and unforgettable romantic holidays from the UK.",
    featuredOffers: [
      { label: "Honeymoon escape", cta: "Get a quote", fallback: { title: "Maldives romantic escapes", subtitle: "Overwater villas and quiet white-sand islands.", icon: "heart", cta: { label: "Get a quote", href: tripInterestHref("maldives-honeymoon") } } },
      { label: "Honeymoon favourite", route: { from: "LHR", to: "BKK" }, cta: "View fare", fallback: { title: "Thailand beach holidays", subtitle: "Bangkok, then the islands.", icon: "beach", cta: { label: "Get a quote", href: "/request-a-quote?to=BKK" } } },
      { label: "Featured fare", route: { from: "LHR", to: "DXB" }, cta: "View fare", fallback: { title: "Dubai getaways", subtitle: "Winter sun, beaches and desert evenings.", icon: "beach", cta: { label: "Get a quote", href: "/request-a-quote?to=DXB" } } },
    ],
    cta: { label: "Plan your honeymoon", href: tripInterestHref("honeymoon") },
  },
  {
    id: "north-america",
    active: true,
    image: {
      desktop: { src: "/images/hero/north-america-desktop.webp", width: 1536, height: 1024 },
      mobile: { src: "/images/hero/north-america-mobile.webp", width: 750, height: 1000 },
      alt: "Two people canoeing on a turquoise mountain lake surrounded by pine forest and snowy peaks",
      position: "center 60%",
    },
    label: "North American adventures",
    headline: "Discover USA",
    highlight: "& Canada holidays",
    description: "Big-city breaks, family escapes and unforgettable trips across North America from the UK.",
    featuredOffers: [
      { label: "Popular fare", route: { from: "LHR", to: "JFK" }, cta: "View fare", fallback: { title: "New York city breaks", subtitle: "Direct flights to the Big Apple.", icon: "city", cta: { label: "Get a quote", href: "/request-a-quote?to=JFK" } } },
      { label: "Featured fare", route: { from: "LHR", to: "YYZ" }, cta: "View fare", fallback: { title: "Toronto and Niagara", subtitle: "Family visits and Canadian adventures.", icon: "city", cta: { label: "Get a quote", href: "/request-a-quote?to=YYZ" } } },
      { label: "Featured escape", cta: "Get a quote", fallback: { title: "Florida & California", subtitle: "Theme parks, beaches and road trips.", icon: "beach", cta: { label: "Get a quote", href: tripInterestHref("florida-california") } } },
    ],
    cta: { label: "Plan a USA & Canada trip", href: tripInterestHref("usa-canada") },
  },
  {
    id: "africa",
    active: true,
    image: {
      desktop: { src: "/images/hero/africa-desktop.webp", width: 1672, height: 941 },
      mobile: { src: "/images/hero/africa-mobile.webp", width: 706, height: 941 },
      alt: "A traveller resting on rocks watching elephants, giraffes and zebras on the savannah below Mount Kilimanjaro at sunset",
      position: "center 65%",
    },
    label: "Your gateway to Africa",
    headline: "Closer to home.",
    highlight: "Further to explore.",
    description: "Discover great-value flights from the UK to your favourite African destinations.",
    featuredOffers: [
      { label: "Featured deal", route: { from: "LHR", to: "NBO" }, cta: "View fare", fallback: { title: "Flights to Nairobi", subtitle: "Safaris and the Kenyan coast.", icon: "globe", cta: { label: "Get a quote", href: "/request-a-quote?to=NBO" } } },
      { label: "Featured fare", route: { from: "LHR", to: "LOS" }, cta: "View fare", fallback: { title: "Flights to Lagos", subtitle: "Trips home, weddings and business.", icon: "globe", cta: { label: "Get a quote", href: "/request-a-quote?to=LOS" } } },
      { label: "Featured fare", route: { from: "MAN", to: "JNB" }, cta: "View fare", fallback: { title: "Flights to Johannesburg", subtitle: "Gateway to southern Africa.", icon: "globe", cta: { label: "Get a quote", href: "/request-a-quote?to=JNB" } } },
    ],
    // /flights with its existing region filter set to Africa (FareList reads ?region=), scrolled to the list.
    cta: { label: "Explore Africa flights", href: "/flights?region=Africa#all-fares" },
  },
];

export const activeHeroBanners = () => heroBanners.filter((b) => b.active);

export const heroSlides: HeroSlide[] = [
  { code: "LOS", city: "Lagos", country: "Nigeria" },
  { code: "ACC", city: "Accra", country: "Ghana" },
  { code: "NBO", city: "Nairobi", country: "Kenya" },
  { code: "JNB", city: "Johannesburg", country: "South Africa" },
];

/** Prices are NOT stored here: the card shows the cheapest live offer for the route, if any. */
export type PopularRoute = {
  id: string;
  from: { code: string; city: string };
  to: { code: string; city: string; country: string };
  note: string;
  /**
   * Card photo + the city named on its location tag. TODO: add `image` from the photo brief
   * (e.g. /images/routes/london.jpg, 4:3, a landmark of `photo.city`). Without one the card shows a
   * branded gradient so the layout holds.
   */
  photo: { city: string; image?: string; alt?: string };
};

export const popularRoutes: PopularRoute[] = [
  {
    id: "lhr-los",
    from: { code: "LHR", city: "London" },
    to: { code: "LOS", city: "Lagos", country: "Nigeria" },
    note: "A favourite for visiting family over the holidays.",
    photo: {
      city: "London",
      image: "/images/routes/london.jpg",
      alt: "The Tower of London beside the River Thames, with the City skyline behind",
    },
  },
  {
    id: "lhr-acc",
    from: { code: "LHR", city: "London" },
    to: { code: "ACC", city: "Accra", country: "Ghana" },
    note: "Direct and connecting options to compare.",
    photo: { city: "Accra", image: "/images/destinations/accra.jpg", alt: "Independence Arch in Accra under a blue sky" },
  },
  {
    id: "lhr-nbo",
    from: { code: "LHR", city: "London" },
    to: { code: "NBO", city: "Nairobi", country: "Kenya" },
    note: "City breaks, safaris and trips home.",
    photo: { city: "Nairobi", image: "/images/destinations/nairobi.jpg", alt: "Nairobi skyline with the Kenyatta International Convention Centre" },
  },
  {
    id: "man-los",
    from: { code: "MAN", city: "Manchester" },
    to: { code: "LOS", city: "Lagos", country: "Nigeria" },
    note: "Start your journey closer to home in the North.",
    photo: { city: "Manchester" },
  },
  {
    id: "lhr-jnb",
    from: { code: "LHR", city: "London" },
    to: { code: "JNB", city: "Johannesburg", country: "South Africa" },
    note: "Overnight flights into southern Africa.",
    photo: { city: "Johannesburg", image: "/images/destinations/johannesburg.jpg", alt: "Johannesburg skyline with the Hillbrow Tower" },
  },
  {
    id: "lgw-acc",
    from: { code: "LGW", city: "London" },
    to: { code: "ACC", city: "Accra", country: "Ghana" },
    note: "Flying from Gatwick? Compare connecting options.",
    photo: { city: "Accra", image: "/images/destinations/accra.jpg", alt: "Independence Arch in Accra under a blue sky" },
  },
  {
    id: "lhr-abv",
    from: { code: "LHR", city: "London" },
    to: { code: "ABV", city: "Abuja", country: "Nigeria" },
    note: "Straight to Nigeria's capital.",
    photo: { city: "Abuja", image: "/images/destinations/abuja.jpg", alt: "The golden dome of the National Mosque in Abuja" },
  },
  {
    id: "lhr-cpt",
    from: { code: "LHR", city: "London" },
    to: { code: "CPT", city: "Cape Town", country: "South Africa" },
    note: "Mountains, coast and long summer days.",
    photo: { city: "Cape Town", image: "/images/destinations/cape-town.jpg", alt: "Table Mountain above Cape Town in golden light" },
  },
];

export type Destination = {
  code: string;
  city: string;
  country: string;
  /** ISO 3166-1 alpha-2, for the flag icon. */
  countryCode: "NG" | "GH" | "KE" | "ZA" | "FR" | "NL";
  blurb: string;
  /** Photo in /public/images/destinations (Unsplash licence: free to use, no credit required). */
  image?: string;
  alt?: string;
  size: "large" | "wide" | "small";
  /** Commons photos need a visible credit (shown under the grid). From src/data/explore-photos.ts. */
  credit?: ExplorePhoto["credit"];
};

export const destinations: Destination[] = [
  { code: "LOS", city: "Lagos", country: "Nigeria", countryCode: "NG", blurb: "Energy, food and family.", size: "large", image: "/images/destinations/lagos.jpg", alt: "The Lekki-Ikoyi Link Bridge in Lagos lit up at night" },
  { code: "ACC", city: "Accra", country: "Ghana", countryCode: "GH", blurb: "Culture, coastline and connection.", size: "small", image: "/images/destinations/accra.jpg", alt: "Independence Arch in Accra under a blue sky" },
  { code: "NBO", city: "Nairobi", country: "Kenya", countryCode: "KE", blurb: "Where city life meets the wild.", size: "small", image: "/images/destinations/nairobi.jpg", alt: "Nairobi skyline with the Kenyatta International Convention Centre" },
  { code: "JNB", city: "Johannesburg", country: "South Africa", countryCode: "ZA", blurb: "Gateway to southern Africa.", size: "wide", image: "/images/destinations/johannesburg.jpg", alt: "Johannesburg skyline with the Hillbrow Tower" },
  { code: "CDG", city: "Paris", country: "France", countryCode: "FR", blurb: "Art, cafés and the Seine.", size: "small", image: explorePhotos["home/paris"].src, alt: explorePhotos["home/paris"].alt, credit: explorePhotos["home/paris"].credit },
  { code: "AMS", city: "Amsterdam", country: "Netherlands", countryCode: "NL", blurb: "Canals, bikes and museums.", size: "small", image: explorePhotos["home/amsterdam"].src, alt: explorePhotos["home/amsterdam"].alt, credit: explorePhotos["home/amsterdam"].credit },
];

/** Background photo for the "Anywhere else?" tile. */
export const worldwideImage = "/images/destinations/worldwide.jpg";

// Copy is deliberately short: one line per card.

/**
 * How an enquiry works (shown inside "More than just a flight booking"). Factual only: no 24/7,
 * price-match, flexible-payment or protection claims until verified (CLAUDE.md rule 4).
 */
export const steps = [
  { title: "Tell us your trip", body: "Share your route, dates and passengers using the form at the top of the page." },
  { title: "We check the fares", body: "Our travel team compares direct and connecting options for your dates." },
  {
    title: "Get your quote",
    body: "A personal quote with the confirmed fare and conditions. Nothing is booked until you say yes.",
  },
];

export const faqs = [
  {
    q: "Can I book online?",
    a: "Not yet. Send an enquiry and a travel agent sends you a quote. You decide whether to go ahead.",
  },
  {
    q: "Do you only fly to Africa?",
    a: "No. Africa is our speciality, but we quote flights from the UK to anywhere in the world.",
  },
  {
    q: "Are the prices on the site live?",
    a: "No. Fares are starting-from prices, and they change daily. We confirm the price before you book.",
  },
  {
    q: "Does an enquiry cost anything?",
    a: "No. It's free and there's no obligation.",
  },
  {
    q: "How quickly will I hear back?",
    a: `As soon as our team has checked fares for your dates, by email or phone. Need an answer sooner? Call ${siteConfig.contact.phone}.`,
  },
];

/**
 * Seasonal collections (homepage). Copy is general planning advice, not fare claims; no prices.
 * `months` is display text only. Replace from Sanity later without changing the design.
 */
export type Season = {
  id: string;
  months: string;
  title: string;
  body: string;
  /** Destination IATA codes for this season. */
  destinations: string[];
  /** Travel dates the season covers (ISO). A fare is shown only if its travel window overlaps these. */
  window: { from: string; to: string };
  image: string;
  /** Small icon beside the title (mapped to a Lucide icon in Seasons.tsx). */
  icon: "gift" | "flower" | "sun" | "palm";
};

export const seasons: Season[] = [
  {
    id: "christmas",
    months: "Dec – Jan",
    title: "Christmas & New Year",
    body: "A favourite time to be home with family. Asking early gives you more choice of flights and times.",
    destinations: ["LOS", "ACC", "ABV", "NBO"],
    window: { from: "2026-12-01", to: "2027-01-15" },
    image: "/images/destinations/lagos.jpg",
    icon: "gift",
  },
  {
    id: "easter",
    months: "Mar – Apr",
    title: "Easter & spring",
    body: "Short school holidays: ideal for a quick trip home or an early-season break in the sun.",
    destinations: ["ACC", "LOS", "DXB", "JNB"],
    window: { from: "2027-03-20", to: "2027-04-20" },
    image: "/images/destinations/accra.jpg",
    icon: "flower",
  },
  {
    id: "summer",
    months: "Jul – Aug",
    title: "Summer holidays",
    body: "The long school break for family visits, weddings and celebrations.",
    destinations: ["LOS", "NBO", "ISB", "LHE"],
    window: { from: "2027-07-15", to: "2027-09-05" },
    image: "/images/destinations/nairobi.jpg",
    icon: "sun",
  },
  {
    id: "winter-sun",
    months: "Nov – Mar",
    title: "Winter sun",
    body: "Swap the UK winter for summer in southern Africa, or sunshine in Dubai and Bangkok.",
    destinations: ["CPT", "JNB", "DXB", "BKK"],
    window: { from: "2026-11-01", to: "2027-03-31" },
    image: "/images/destinations/cape-town.jpg",
    icon: "palm",
  },
];

/**
 * Travel purposes (homepage). Each links to the quote form with `?purpose=<id>`, which adds a short
 * note to the enquiry so the team knows the context. No services are promised beyond quoting flights.
 */
export type TravelPurpose = { id: string; title: string; body: string; note: string };

export const travelPurposes: TravelPurpose[] = [
  { id: "family", title: "Visiting family", body: "Trips home, school holidays and long stays.", note: "Travel purpose: visiting family" },
  { id: "celebration", title: "Weddings & celebrations", body: "Getting everyone there on the same dates.", note: "Travel purpose: wedding or celebration" },
  { id: "business", title: "Business travel", body: "Flexible fares and tight schedules.", note: "Travel purpose: business" },
  { id: "students", title: "Students", body: "Term dates, one-way flights and extra bags.", note: "Travel purpose: student travel" },
  { id: "group", title: "Groups & multi-city", body: "Several travellers or several stops.", note: "Travel purpose: group or multi-city" },
  { id: "assistance", title: "Special assistance", body: "Wheelchairs, infants and travelling alone.", note: "Travel purpose: special assistance needed" },
];

/**
 * Travel tips (homepage "Before you fly"). Advice is general and points to official sources;
 * it never states a country's entry rules.
 */
export type TravelTip = { title: string; body: string; href: string; linkText: string; external?: boolean };

export const travelTips: TravelTip[] = [
  {
    title: "Check entry requirements early",
    body: "Visa and entry rules differ by country and can change. Check the official advice for your destination before you book.",
    href: "https://www.gov.uk/foreign-travel-advice",
    linkText: "GOV.UK foreign travel advice",
    external: true,
  },
  {
    title: "Look at your passport dates",
    body: "Some countries need your passport to be valid for months after you arrive. Renewals can take weeks, so check now.",
    href: "https://www.gov.uk/renew-adult-passport",
    linkText: "Renew a UK passport",
    external: true,
  },
  {
    title: "Taking gifts home?",
    body: "Baggage allowances vary by airline and fare. Tell us what you're carrying and we'll compare options for you.",
    href: "#enquiry",
    linkText: "Ask about baggage",
  },
];

/**
 * "About flights from the UK" (homepage, 15 Dec 2026): long-form text in a fixed-height scroll area (same
 * ScrollPanel as the flight-details "About this route"). General, factual wording only: no prices, schedules,
 * allowances or availability; hubs and UK airports come from the airline guides / airports data.
 */
export const aboutFlights: { heading: string; paragraphs: string[]; points?: string[] }[] = [
  {
    heading: "Flights from the UK to Africa and worldwide",
    paragraphs: [
      "123Flights helps UK travellers explore flights to Africa and destinations around the world, from trips home and family visits to weddings, business and holidays.",
      "Tell us your route and dates and a UK travel agent compares the options and sends you a quote. It is free and there is no obligation.",
    ],
  },
  {
    heading: "Where you can fly from",
    paragraphs: [
      "We quote flights from the main UK airports, including London Heathrow, London Gatwick, Manchester and Birmingham. If you live elsewhere, tell us your nearest airport and we will look at what is possible.",
    ],
  },
  {
    heading: "Direct or connecting flights",
    paragraphs: [
      "Some routes are direct. Many connect through a hub such as Istanbul, Doha, Dubai or Addis Ababa. What is available depends on the airline, the route and your dates, so we confirm it when we quote.",
    ],
  },
  {
    heading: "Choosing an airline",
    paragraphs: [
      "Fares, cabins and services differ by airline. Our airline guides explain fare types and cabins, and we compare options for your dates.",
    ],
  },
  {
    heading: "Travelling at busy times",
    paragraphs: [
      "Christmas and New Year, Easter and the summer holidays are usually busy. Asking early gives you more choice of flights and times.",
    ],
  },
  {
    heading: "Baggage, documents and quotes",
    paragraphs: [
      "Baggage allowances depend on the airline and fare, so we confirm them in your quote. Fares change often, and we confirm the current fare for your dates before you decide.",
      "Before you travel, check passport validity and the entry rules for your destination on GOV.UK.",
    ],
  },
];
