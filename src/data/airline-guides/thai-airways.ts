import type { AirlineGuide } from "./types";

const thai: AirlineGuide = {
  slug: "thai-airways",
  name: "Thai Airways",
  shortName: "Thai Airways",
  article: "a",
  iata: "TG",
  accent: ["#5B2C83", "#C9A14A", "#D61F7C"],
  hub: { code: "BKK", city: "Bangkok", airport: "Suvarnabhumi Airport" },
  alliance: "Star Alliance",
  loyalty: "Royal Orchid Plus",

  categories: ["asia"],
  menuGroup: "asia",
  menuLine: "Direct to Bangkok",
  cardLine: "Thailand's national airline, flying nonstop from Heathrow to Bangkok and on across Asia and Australia.",
  regions: ["Thailand", "Asia Pacific", "Australia"],
  markets: ["worldwide"],

  seo: {
    title: "Thai Airways Flights from London",
    description:
      "Thai Airways flights from Heathrow to Bangkok, with connections to Phuket, Chiang Mai, Bali and Australia. Fare types, baggage tips and a free quote.",
  },
  hero: {
    heading: "Discover Thai Airways flights from London",
    intro:
      "Fly nonstop from Heathrow to Bangkok, then on to Thailand's islands, Bali or Australia. We compare Thai Airways fares and connections for your dates.",
    image: {
      src: "/images/airline-deals/thai-airways/hero.jpg",
      alt: "A Thai Airways passenger jet taking off past an airport control tower",
      credit: "Unsplash vemt1oNMyQg, Unsplash Licence",
    },
  },
  journey: [
    { code: "LHR", label: "London" },
    { code: "BKK", label: "Bangkok" },
    { code: "HKT", label: "Phuket & beyond" },
  ],
  overview: [
    "Thai Airways flies nonstop between London Heathrow Terminal 2 and Bangkok Suvarnabhumi, making it one of the simplest ways to start a Thailand holiday or a longer trip through Asia.",
    "Bangkok also works as a convenient stop on the way to Australia and Bali. Thai is a Star Alliance member, so its flights can earn and use Royal Orchid Plus miles and partner benefits.",
  ],
  glance: [
    { label: "London terminal", value: "Heathrow Terminal 2" },
    { label: "Cabins", value: "Royal Silk (business) and Economy; Royal First and Premium Economy on some aircraft only" },
    { label: "Baggage system", value: "Piece concept for travel from 2 Mar 2026" },
  ],
  ukAirports: [{ code: "LHR", city: "London Heathrow" }],
  routesTitle: "Where can you fly with Thai Airways?",
  routesIntro: "Start with the nonstop flight to Bangkok, then add a connection on Thai's own network. Ask us about anywhere else in Asia.",
  routes: [
    { from: "LHR", to: "BKK", city: "Bangkok", country: "Thailand", kind: "direct", line: "Temples, street food and the start of most Thailand itineraries." },
    { from: "LHR", to: "HKT", city: "Phuket", country: "Thailand", kind: "connecting", via: "BKK", line: "Andaman beaches and island-hopping, one change in Bangkok." },
    { from: "LHR", to: "CNX", city: "Chiang Mai", country: "Thailand", kind: "connecting", via: "BKK", line: "Old-city temples and mountain air in the north." },
    { from: "LHR", to: "DPS", city: "Bali (Denpasar)", country: "Indonesia", kind: "connecting", via: "BKK", line: "Rice terraces, surf and villas, via Bangkok." },
    { from: "LHR", to: "SYD", city: "Sydney", country: "Australia", kind: "connecting", via: "BKK", line: "Break the long trip to Australia with a stop in Bangkok." },
    { from: "LHR", to: "MEL", city: "Melbourne", country: "Australia", kind: "connecting", via: "BKK", line: "Coffee, laneways and family visits Down Under." },
  ],
  onboard: {
    intro:
      "Thai's long-haul cabins depend on the aircraft. Royal Silk is its business class; Royal First and Premium Economy exist on some aircraft only, so we confirm what your London flight offers.",
    cabins: [
      { name: "Economy", text: "Thai's main cabin, with checked baggage included under its piece system." },
      { name: "Royal Silk", text: "Thai's business class, with higher baggage weight limits per piece." },
    ],
    extras: ["THAI Sky Connect Wi-Fi on selected A350, 787 and 777-300ER aircraft (paid packages)", "Royal Orchid Plus elite members get some free Wi-Fi time"],
  },
  fares: {
    intro: "Thai sells economy in four fare types. The cheaper the fare, the stricter the rules, so it pays to match the fare to how fixed your dates are.",
    brands: [
      { name: "Saver", text: "The lowest price. Thai lists it as non-refundable and not cancellable." },
      { name: "Standard", text: "Cancellation allowed for a fee, according to Thai's fare rules." },
      { name: "Flexi", text: "Free date changes, though a no-show fee can apply." },
      { name: "Full Flex", text: "The most flexible economy fare, with free changes." },
    ],
    baggage: [
      "Thai moved to the piece concept for travel from 2 March 2026: you get a number of bags rather than a total weight.",
      "Each checked piece can weigh up to 23 kg in Economy and Premium Economy, and 32 kg in Royal Silk and Royal First.",
      "How many pieces you get depends on the fare type and route, and Thai's market pages differ, so we confirm it for your ticket.",
    ],
    baggageUrl: "https://www.thaiairways.com/en-th/content/baggage/checked-baggage/",
  },
  guide: {
    eyebrow: "Travel planning",
    title: "Connecting through Bangkok",
    intro: "Bangkok Suvarnabhumi is Thai's home airport. Here's how to make the most of a journey that goes through it.",
    points: [
      { title: "Heathrow Terminal 2", text: "Thai's London flights use Terminal 2, the Star Alliance terminal at Heathrow." },
      { title: "Islands and the north", text: "Phuket and Chiang Mai connect through Bangkok on Thai's own flights, which keeps the journey on one airline." },
      { title: "Australia and Bali", text: "Thai flies on from Bangkok to Sydney, Melbourne, Perth and Bali, a good way to break a long journey." },
      { title: "Check bags through", text: "When the whole trip is on one ticket, ask us to confirm your bags are checked through to your final airport." },
    ],
  },
  faqs: [
    { q: "Does Thai Airways fly direct from London?", a: "Yes. Thai flies nonstop between London Heathrow Terminal 2 and Bangkok Suvarnabhumi. We confirm the schedule for your dates." },
    {
      q: "What are Thai Airways' economy fare types?",
      a: "Saver, Standard, Flexi and Full Flex. They differ mainly in change, cancellation and refund rules, and baggage can vary by fare and route.",
    },
    {
      q: "How much baggage do I get with Thai Airways?",
      a: "Since 2 March 2026 Thai uses a piece system: up to 23 kg per bag in Economy and 32 kg in Royal Silk. The number of bags depends on your fare and route, and your quote shows it.",
    },
    { q: "Can I fly to Phuket or Chiang Mai with Thai Airways?", a: "Yes, with a connection in Bangkok on Thai's own flights. Tell us your dates and we'll quote the whole journey." },
    { q: "Does Thai Airways have Wi-Fi?", a: "THAI Sky Connect Wi-Fi is available on selected A350, 787 and 777-300ER aircraft, with paid packages. Whether your flight has it depends on the aircraft." },
  ],
  related: ["emirates", "qatar-airways", "etihad-airways", "british-airways"],
  sources: [
    "https://www.heathrow.com/more/contact-us/airline-contacts/Thai Airways",
    "https://www.nationthailand.com/business/40070584",
    "https://www.thaiairways.com/en-gb/content/news-and-announcements/piece-concept/",
    "https://www.thaiairways.com/en-th/content/baggage/checked-baggage/",
    "https://thaiairways.com/booking/flexpricer/en/TGESV2.html",
    "https://www.thaiairways.com/en-th/content/offers-Promotions/royal-orchid-plus/Complimentary-In-flight-Wi-Fi",
  ],
  lastVerified: "2026-11-23",
};

export default thai;
