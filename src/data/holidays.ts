import { Building2, Gem, Heart, Sun, Users, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { moreUkAirports, ukAirports } from "@/data/airports";

/**
 * Content for the /holidays page. Photos: Unsplash (free licence), saved in public/images/holidays:
 *   hero: maldives DtWyp_4YEes · santorini 64nCpuzkgVY · cappadocia ygtKS8lyjb4 · family-beach yalGpCauYls
 *   destinations/: maldives bNNS4inRa38 · egypt QWVRtZuRFhg · turkey 0n0AHB1fgTQ · morocco NncAbldgViA ·
 *     thailand TejFa7VW5e4 · caribbean 7TP-kYL5y9o (dubai reuses /images/destinations/dubai.jpg)
 *   styles/: beach VHjY9XrkIEo · family yalGpCauYls · luxury 9jv7xfb8cbM · honeymoon 6N2mSJsKTtA ·
 *     all-inclusive GidX127WUXE · city-breaks LLRENtzIo34
 *   cta-coastal-walk: Pexels 5937250 (Kampus Production, Pexels Licence), see holidayCta below
 * No prices, packages, hotel names or availability: 123Flights quotes holidays through an agent.
 */

export type CollageImage = { src: string; alt: string; place: string };

export const heroCollage: { main: CollageImage; top: CollageImage; bottom: CollageImage; inset: CollageImage } = {
  main: {
    src: "/images/holidays/maldives.jpg",
    alt: "Overwater villas linked by wooden walkways above a turquoise lagoon in the Maldives",
    place: "Maldives",
  },
  top: {
    src: "/images/holidays/santorini.jpg",
    alt: "White houses and blue domes overlooking the sea in Santorini",
    place: "Santorini, Greece",
  },
  bottom: {
    src: "/images/holidays/cappadocia.jpg",
    alt: "Colourful hot air balloons rising over the valleys of Cappadocia",
    place: "Cappadocia, Turkey",
  },
  inset: { src: "/images/holidays/family-beach.jpg", alt: "A family walking along the beach at sunset", place: "Family holidays" },
};

/** Suggestions for the destination field only. Customers can type anywhere. */
export const holidayDestinationSuggestions = [
  "Maldives",
  "Dubai",
  "Turkey",
  "Egypt",
  "Morocco",
  "Greece",
  "Spain",
  "Cyprus",
  "Thailand",
  "Bali",
  "Mauritius",
  "Barbados",
  "Jamaica",
  "St Lucia",
  "Antigua",
  "Mexico",
];

export const ANY_LONDON = "Any London airport";
export const NOT_SURE = "Not sure yet";

/** Departure airport options (UK only): named airports, then "any London" / "not sure". */
export const holidayDepartureAirports = [
  ...[...ukAirports, ...moreUkAirports].map((a) => (a.city === "London" ? `London ${a.name}` : a.city)),
  ANY_LONDON,
  NOT_SURE,
];

/** Holiday length options (value = what the agent sees). */
export const holidayDurations = ["3–4 nights", "5–6 nights", "7 nights", "10 nights", "14 nights", "3 weeks or more", NOT_SURE];

// ---------- Featured destinations (gallery) ----------
// `name` is what goes into the enquiry form's destination field. No prices or availability.

export type HolidayDestination = { name: string; line: string; image: string; alt: string };

export const holidayDestinations: HolidayDestination[] = [
  {
    name: "Maldives",
    line: "Overwater villas, coral reefs and the clearest lagoons.",
    image: "/images/holidays/destinations/maldives.jpg",
    alt: "Overwater villas arranged in a circle on a turquoise lagoon in the Maldives",
  },
  {
    name: "Dubai",
    line: "Year-round sun, desert adventures and iconic skylines.",
    image: "/images/destinations/dubai.jpg",
    alt: "The Dubai skyline at sunset",
  },
  {
    name: "Turkey",
    line: "Istanbul's bazaars, the Aegean coast and Cappadocia.",
    image: "/images/holidays/destinations/turkey.jpg",
    alt: "The Galata Tower rising above the rooftops of Istanbul",
  },
  {
    name: "Morocco",
    line: "Marrakech souks, blue Chefchaouen and Atlas views.",
    image: "/images/holidays/destinations/morocco.jpg",
    alt: "The blue and white houses of Chefchaouen on a hillside in Morocco",
  },
  {
    name: "Thailand",
    line: "Island hopping, golden temples and street food.",
    image: "/images/holidays/destinations/thailand.jpg",
    alt: "Boats on the turquoise water of Maya Bay between limestone cliffs in Thailand",
  },
  {
    name: "Caribbean",
    line: "Barbados, Jamaica, St Lucia and more turquoise bays.",
    image: "/images/holidays/destinations/caribbean.jpg",
    alt: "Palm trees on a white-sand Caribbean beach beside turquoise water",
  },
];

// ---------- Holiday styles (selector) ----------
// `label` is what goes into the enquiry form's holiday style field. Ideas are suggestions, not offers.

export type HolidayStyle = { key: string; label: string; icon: LucideIcon; line: string; ideas: string[]; image: string; alt: string };

export const holidayStyles: HolidayStyle[] = [
  {
    key: "beach",
    label: "Beach holidays",
    icon: Sun,
    line: "Sun, sea and soft sand, from the Caribbean to the Indian Ocean.",
    ideas: ["Caribbean", "Maldives", "Thailand"],
    image: "/images/holidays/styles/beach.jpg",
    alt: "Aerial view of a white-sand beach fringed with palm trees and turquoise sea",
  },
  {
    key: "family",
    label: "Family holidays",
    icon: Users,
    line: "Family-friendly hotels and flight times that suit everyone.",
    ideas: ["Turkey", "Dubai", "Egypt"],
    image: "/images/holidays/styles/family.jpg",
    alt: "A family walking along the beach at sunset",
  },
  {
    key: "luxury",
    label: "Luxury escapes",
    icon: Gem,
    line: "Five-star stays, private villas and those special extras.",
    ideas: ["Maldives", "Dubai", "St Lucia"],
    image: "/images/holidays/styles/luxury.jpg",
    alt: "Sun loungers and overwater villas on a tropical island",
  },
  {
    key: "honeymoon",
    label: "Honeymoon holidays",
    icon: Heart,
    line: "Romantic hideaways and sunset views to celebrate together.",
    ideas: ["Maldives", "Greece", "Mauritius"],
    image: "/images/holidays/styles/honeymoon.jpg",
    alt: "The village of Oia in Santorini lit up at dusk above the sea",
  },
  {
    key: "all-inclusive",
    label: "All-inclusive holidays",
    icon: UtensilsCrossed,
    line: "Meals and drinks sorted, so you can simply relax.",
    ideas: ["Turkey", "Egypt", "Jamaica"],
    image: "/images/holidays/styles/all-inclusive.jpg",
    alt: "A resort pool with sun loungers and umbrellas on a sunny day",
  },
  {
    key: "city",
    label: "City breaks",
    icon: Building2,
    line: "Culture, food and shopping in a few unforgettable days.",
    ideas: ["Istanbul", "Marrakech", "Dubai"],
    image: "/images/holidays/styles/city-breaks.jpg",
    alt: "Scooters parked on a narrow cobbled street in Rome",
  },
];

// ---------- FAQs ----------
// Answers describe the real process only: no availability, prices, ATOL, guarantees or response times.

const { phone, email } = siteConfig.contact;

export const holidayFaqs: { q: string; a: string }[] = [
  {
    q: "Can I ask for flights only, or a complete holiday?",
    a: "Either. Use the form at the top of this page for a holiday (flights plus hotel), or ask for a flight-only quote to any destination. Our team quotes both.",
  },
  {
    q: "Can I request a personalised holiday quote?",
    a: "Yes. Tell us where you'd like to go, when, who's travelling and the style of holiday you have in mind, and a travel agent will put together options for you to review. It's free to ask and there's no obligation.",
  },
  {
    q: "Can I enquire if my destination or dates are flexible?",
    a: 'Yes. Tick "My dates are flexible", or choose "Not sure yet" for your airport or length of stay. Being flexible can open up more options to compare.',
  },
  {
    q: "Can you plan family or group trips?",
    a: "Yes. Add everyone who's travelling, choose Family holidays if it suits, and your agent will look for flights, rooms and board options that work for the whole group.",
  },
  {
    q: "Are the fares shown confirmed?",
    a: "No. Fares on this page are starting-from prices and change daily. We check availability and the exact price for your dates before anything is booked.",
  },
  {
    q: "How can I speak to a travel agent?",
    a: `Call our London team on ${phone} or email ${email}. You can also share your plans using the holiday form at the top of this page.`,
  },
];

/**
 * Closing CTA photo. TEMPORARY free stock image until the designers supply a custom visual: to replace it,
 * drop a new file in public/images/holidays/ and update src, alt and credit here (nothing else changes).
 * Source: https://www.pexels.com/photo/couple-walking-near-sea-5937250/ (Cabo da Roca, Portugal),
 * photographer Kampus Production (https://www.pexels.com/@kampus/), Pexels Licence (free to use, no
 * attribution required). Saved 1800px wide, mozjpeg q80.
 */
export const holidayCta = {
  image: "/images/holidays/cta-coastal-walk.jpg",
  alt: "A couple walking a clifftop coastal path towards the sea on a sunny day",
  credit: "Kampus Production on Pexels (Pexels Licence)",
  /** Focal point for object-position: keeps the couple and the sea stacks in frame at every crop. */
  position: "50% 60%",
};
