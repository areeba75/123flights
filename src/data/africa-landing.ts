import type { Faq } from "@/data/countries";

/**
 * Content for the paid-ads landing page /flights-to-africa (7 Dec 2026). Facts only, in line with CLAUDE.md:
 * no fares, schedules, flight times, direct-route claims, guarantees, reviews or accreditation claims; entry rules
 * point to GOV.UK per country. Destinations, airports and airline routes come from the existing verified data
 * (src/data/countries.ts, src/data/airports.ts, src/data/airline-guides).
 */

/**
 * Id of the landing page's quote form (scroll target for every quote button and the sticky bar). Lives here, NOT in
 * the "use client" button module: a constant exported from a client module becomes a client reference on the server.
 */
export const AFRICA_FORM_ID = "africa-quote";

type AfricaHighlight = { label: string; icon: "city" | "culture" | "nature" | "coast" | "mountain" | "wildlife" };

export const africaDestinationHighlights: Record<string, readonly AfricaHighlight[]> = {
  LOS: [{ label: "Skyline", icon: "city" }, { label: "Art gallery", icon: "culture" }, { label: "Lekki coast", icon: "coast" }],
  ABV: [{ label: "National Mosque", icon: "culture" }, { label: "Aso Rock", icon: "mountain" }, { label: "City parks", icon: "nature" }],
  ACC: [{ label: "Labadi Beach", icon: "coast" }, { label: "Old town", icon: "city" }, { label: "History", icon: "culture" }],
  NBO: [{ label: "National park", icon: "wildlife" }, { label: "City skyline", icon: "city" }, { label: "Giraffe Centre", icon: "nature" }],
  JNB: [{ label: "City skyline", icon: "city" }, { label: "Museums", icon: "culture" }, { label: "City parks", icon: "nature" }],
  CPT: [{ label: "Table Mountain", icon: "mountain" }, { label: "Beaches", icon: "coast" }, { label: "Wine routes", icon: "nature" }],
};

/** The 10 African country pages featured on the landing page, in the order shown. */
export const africaLandingSlugs = [
  "nigeria", "ghana", "kenya", "south-africa", "ethiopia", "uganda", "tanzania", "zimbabwe", "egypt", "morocco",
] as const;

export const africaWhyBook: { title: string; text: string }[] = [
  { title: "A personal flight quote", text: "Tell us your route and dates; a UK travel agent checks the options for you." },
  { title: "Direct and connecting options", text: "We look at nonstop flights where they exist and good connections where they don't." },
  { title: "Help with bags and needs", text: "Extra baggage, travelling with children or special requests: just tell us." },
  { title: "Clear before you book", text: "You see the fare, baggage and conditions before anything is booked." },
];

export const africaGuide: { title: string; text: string }[] = [
  {
    title: "Choosing your departure airport",
    text: "London Heathrow and Gatwick have the widest choice of flights to Africa, and many routes also connect from Manchester and Birmingham. Tell us the airports you can reach and we will compare options from each.",
  },
  {
    title: "Direct or connecting flights",
    text: "Some cities, such as Lagos, Accra, Nairobi and Johannesburg, have nonstop flights from London on some airlines. Many other journeys connect through a hub in Africa, the Middle East or Europe. We can quote both, and keep connecting journeys on one ticket where possible.",
  },
  {
    title: "Visiting family and friends",
    text: "Let us know if you are flying for a wedding, a funeral or a family visit, how long you plan to stay and who is travelling, so we can look at dates and fare types that suit the trip.",
  },
  {
    title: "Planning around school holidays",
    text: "Christmas, Easter and the summer holidays are the busiest times to fly to Africa from the UK. Asking early gives you more choice of flights and times.",
  },
  {
    title: "Baggage",
    text: "Baggage allowances depend on the airline, the route and the fare type. Tell us what you need to carry and we will confirm the allowance with your quote before you book.",
  },
  {
    title: "Travel documents and entry requirements",
    text: "Entry rules are different for every country and can change. Check the GOV.UK foreign travel advice page for the country you are visiting, and your airline's requirements, well before you travel.",
  },
];

export const africaFaqs: Faq[] = [
  {
    q: "Which UK airports can I depart from?",
    a: "You can ask us about flights from any UK airport. London Heathrow, Gatwick, Manchester and Birmingham have the most options; tell us which airports suit you and we will compare them.",
  },
  {
    q: "Can I request flights to Nigeria, Ghana or Kenya?",
    a: "Yes. We quote flights from the UK to Lagos, Abuja, Port Harcourt, Accra, Nairobi and anywhere else in Africa. Choose the destination in the form, or type the city you need.",
  },
  {
    q: "Can I ask about direct and connecting flights?",
    a: "Yes. Tell us if you prefer a direct flight and we will check nonstop options where they exist, alongside connecting journeys.",
  },
  {
    q: "Can you help with additional baggage?",
    a: "Yes. Add your baggage needs to the additional requirements box and we will confirm what each option includes before you book.",
  },
  {
    q: "Can I request a family or group quotation?",
    a: "Yes. Enter the number of adults, children and infants in the form. For larger groups, mention the group size in the additional requirements box or call our team.",
  },
  {
    q: "What details are needed for a flight quote?",
    a: "Your departure airport, destination, travel dates, who is travelling and your cabin class, plus your name, email and phone number so we can reply.",
  },
  {
    q: "How will I receive my flight options?",
    a: "A member of our UK travel team replies by email or phone with the options for your dates. Nothing is booked until you say yes.",
  },
  {
    q: "Do flight prices change?",
    a: "Yes. Airfares change with demand and availability, so we confirm the current price for your exact dates in your quote before you book.",
  },
];
