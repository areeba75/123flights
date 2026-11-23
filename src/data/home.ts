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
 * Homepage hero background video, hotlinked from Pexels (free Pexels licence, commercial use, no credit
 * required): Pexels video 11385039 "Sunset and airplane wing" (wing above golden clouds at sunset), chosen
 * 23 Nov 2026 as a free alternative to an iStock clip that was only available as a watermarked preview.
 * Desktop uses the 960×540 copy (13 MB), phones the 640×360 copy (6.5 MB); it sits under a navy wash, so
 * the 1280×720 (22 MB) copy is not worth the data.
 * The poster (a 1280×720 frame of the same clip, public/images/hero-poster.jpg) shows first: it is the LCP.
 * The video fades in after the page has loaded. Both are cropped towards the sun (object-[75%_center]) so
 * the tall phone hero shows the sunset rather than plain cloud.
 * TODO before launch: self-host these files (e.g. Vercel Blob) so a Pexels URL change can't break the hero.
 */
export const heroVideo = {
  desktop: "https://videos.pexels.com/video-files/11385039/11385039-sd_960_540_30fps.mp4",
  mobile: "https://videos.pexels.com/video-files/11385039/11385039-sd_640_360_30fps.mp4",
  poster: "/images/hero-poster.jpg",
};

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
  countryCode: "NG" | "GH" | "KE" | "ZA";
  blurb: string;
  /** Photo in /public/images/destinations (Unsplash licence: free to use, no credit required). */
  image?: string;
  alt?: string;
  size: "large" | "wide" | "small";
};

export const destinations: Destination[] = [
  { code: "LOS", city: "Lagos", country: "Nigeria", countryCode: "NG", blurb: "Energy, food and family.", size: "large", image: "/images/destinations/lagos.jpg", alt: "The Lekki-Ikoyi Link Bridge in Lagos lit up at night" },
  { code: "ACC", city: "Accra", country: "Ghana", countryCode: "GH", blurb: "Culture, coastline and connection.", size: "small", image: "/images/destinations/accra.jpg", alt: "Independence Arch in Accra under a blue sky" },
  { code: "NBO", city: "Nairobi", country: "Kenya", countryCode: "KE", blurb: "Where city life meets the wild.", size: "small", image: "/images/destinations/nairobi.jpg", alt: "Nairobi skyline with the Kenyatta International Convention Centre" },
  { code: "JNB", city: "Johannesburg", country: "South Africa", countryCode: "ZA", blurb: "Gateway to southern Africa.", size: "wide", image: "/images/destinations/johannesburg.jpg", alt: "Johannesburg skyline with the Hillbrow Tower" },
  { code: "ABV", city: "Abuja", country: "Nigeria", countryCode: "NG", blurb: "Nigeria's capital, calm and green.", size: "small", image: "/images/destinations/abuja.jpg", alt: "The golden dome of the National Mosque in Abuja" },
  { code: "CPT", city: "Cape Town", country: "South Africa", countryCode: "ZA", blurb: "Mountain, sea and vineyards.", size: "small", image: "/images/destinations/cape-town.jpg", alt: "Table Mountain above Cape Town in golden light" },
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
    body: "A personal quote with the confirmed fare and conditions, usually within hours. Nothing is booked until you say yes.",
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
    a: "No. Fares are indicative and show when we last checked them. We confirm the price before you book.",
  },
  {
    q: "Does an enquiry cost anything?",
    a: "No. It's free and there's no obligation.",
  },
  {
    q: "How quickly will I hear back?",
    a: "Fares are usually sent within hours of your enquiry.",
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
  },
  {
    id: "easter",
    months: "Mar – Apr",
    title: "Easter & spring",
    body: "Short school holidays: ideal for a quick trip home or an early-season break in the sun.",
    destinations: ["ACC", "LOS", "DXB", "JNB"],
    window: { from: "2027-03-20", to: "2027-04-20" },
    image: "/images/destinations/accra.jpg",
  },
  {
    id: "summer",
    months: "Jul – Aug",
    title: "Summer holidays",
    body: "The long school break for family visits, weddings and celebrations.",
    destinations: ["LOS", "NBO", "ISB", "LHE"],
    window: { from: "2027-07-15", to: "2027-09-05" },
    image: "/images/destinations/nairobi.jpg",
  },
  {
    id: "winter-sun",
    months: "Nov – Mar",
    title: "Winter sun",
    body: "Swap the UK winter for summer in southern Africa, or sunshine in Dubai and Bangkok.",
    destinations: ["CPT", "JNB", "DXB", "BKK"],
    window: { from: "2026-11-01", to: "2027-03-31" },
    image: "/images/destinations/cape-town.jpg",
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
 * Route guides (homepage "Popular routes" index). `body` is not shown on the homepage (kept short);
 * it is reusable copy for future destination pages. Every city links to fares or a quote.
 */
export type RouteGuide = { id: string; title: string; body: string; cities: string[] };

export const routeGuides: RouteGuide[] = [
  {
    id: "africa",
    title: "Flights to Africa",
    body: "Our speciality. We quote flights from London Heathrow, Gatwick, Manchester and Birmingham to West, East and Southern Africa, with direct and connecting options compared for you.",
    cities: ["LOS", "ABV", "ACC", "NBO", "JNB", "CPT"],
  },
  {
    id: "south-asia",
    title: "Flights to Pakistan and India",
    body: "For family visits, weddings and holidays. Tell us your dates and baggage needs and we'll compare direct and one-stop routes.",
    cities: ["ISB", "LHE", "DEL", "BOM"],
  },
  {
    id: "middle-east",
    title: "Flights to the Middle East",
    body: "Dubai is a short break in its own right and a popular place to connect onwards to Africa and Asia.",
    cities: ["DXB"],
  },
  {
    id: "americas-asia",
    title: "Flights to the Americas and Asia",
    body: "From city breaks in New York to long-haul trips to Toronto and Bangkok. Not listed? We quote every country.",
    cities: ["JFK", "YYZ", "BKK"],
  },
];
