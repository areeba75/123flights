import type { AirlineGuide } from "./types";

const omanAir: AirlineGuide = {
  slug: "oman-air",
  name: "Oman Air",
  shortName: "Oman Air",
  article: "an",
  iata: "WY",
  accent: ["#00777A", "#B58B4C"],
  hub: { code: "MCT", city: "Muscat", airport: "Muscat International Airport" },
  alliance: "oneworld",
  loyalty: "Sindbad",

  categories: ["middle-east", "asia"],
  menuGroup: "middle-east",
  menuLine: "Via Muscat",
  cardLine: "Oman's national airline, flying from Heathrow to Muscat and on to East Africa and South Asia.",
  regions: ["Oman", "East Africa", "South Asia"],
  markets: ["pakistan", "worldwide"],

  seo: {
    title: "Oman Air Flights from London to Muscat",
    description:
      "Oman Air flights from London Heathrow to Muscat, with connections to Zanzibar, Karachi, Mumbai and Bangkok. Fare bundles, baggage tips and a free quote.",
  },
  hero: {
    heading: "Discover Oman Air flights from London",
    intro: "Fly nonstop from Heathrow to Muscat for Oman's mountains and coast, or connect to East Africa and South Asia. We compare Oman Air options for your dates.",
    image: {
      src: "/images/airline-deals/oman-air/hero.jpg",
      alt: "The white walls and dome of the Sultan Qaboos Grand Mosque in Muscat beside flower gardens",
      credit: "Unsplash lrfId9DkY84, Unsplash Licence",
    },
  },
  journey: [
    { code: "LHR", label: "London" },
    { code: "MCT", label: "Muscat" },
    { code: "ONWARD", label: "Africa & Asia" },
  ],
  overview: [
    "Oman Air flies nonstop between London Heathrow Terminal 4 and Muscat on Boeing 787-9 Dreamliners. Its former Manchester route has ended, so London is its only UK airport.",
    "Oman Air became a full oneworld member in June 2025, so oneworld frequent flyers can earn and use benefits on its flights. Its own programme is Sindbad.",
  ],
  glance: [
    { label: "Heathrow terminal", value: "Terminal 4" },
    { label: "Aircraft on London", value: "Boeing 787-9" },
    { label: "Cabins", value: "Business Studio, Business Class and Economy Class (some 787-9s have two cabins)" },
  ],
  ukAirports: [{ code: "LHR", city: "London Heathrow" }],
  routesTitle: "Where can you fly with Oman Air?",
  routesIntro: "Start with the nonstop flight to Muscat, then connect on Oman Air's own network to East Africa and South Asia.",
  routes: [
    { from: "LHR", to: "MCT", city: "Muscat", country: "Oman", kind: "direct", line: "Forts, souqs and mountain wadis, nonstop from Heathrow." },
    { from: "LHR", to: "ZNZ", city: "Zanzibar", country: "Tanzania", kind: "connecting", via: "MCT", line: "Indian Ocean beaches with one change in Muscat." },
    { from: "LHR", to: "DAR", city: "Dar es Salaam", country: "Tanzania", kind: "connecting", via: "MCT", line: "Tanzania's largest city, via Muscat." },
    { from: "LHR", to: "KHI", city: "Karachi", country: "Pakistan", kind: "connecting", via: "MCT", line: "Pakistan's biggest city, a short hop from Muscat." },
    { from: "LHR", to: "BOM", city: "Mumbai", country: "India", kind: "connecting", via: "MCT", line: "India's financial capital, via Oman." },
    { from: "LHR", to: "COK", city: "Kochi", country: "India", kind: "connecting", via: "MCT", line: "Kerala's backwaters and coast." },
    { from: "LHR", to: "DAC", city: "Dhaka", country: "Bangladesh", kind: "connecting", via: "MCT", line: "Bangladesh's capital with a Muscat connection." },
  ],
  onboard: {
    intro: "On London flights Oman Air uses the Boeing 787-9. Most have three cabins, though some 787-9s have two, so we confirm the layout for your flight.",
    cabins: [
      { name: "Economy Class", text: "Seat-back entertainment on the 787, with baggage set by your fare bundle." },
      { name: "Business Class", text: "Oman Air's business cabin, with access to its Muscat departure lounge." },
      { name: "Business Studio", text: "Oman Air's newest premium product on the 787-9, including 3 hours of free Wi-Fi." },
    ],
    extras: ["Wi-Fi on Boeing 787 aircraft (paid packages; time included for Business Studio)"],
  },
  fares: {
    intro: "Oman Air sells its fares as bundles. On most routes the entry-level economy bundle has no checked bag.",
    brands: [
      { name: "Super Saver", text: "Economy with a 7 kg cabin bag and no checked bag on most routes; no cancellation." },
      { name: "Comfort", text: "Economy with a checked bag included." },
      { name: "Flex", text: "A larger bag, standard seat selection, changes and Miles Upgrade eligibility." },
      { name: "Business Comfort / Flex / Studio", text: "Three business bundles, from standard to Business Studio." },
    ],
    baggage: [
      "Economy Super Saver includes a cabin bag only on most routes.",
      "Some routes, including Mumbai, Delhi, Karachi, Dhaka, Cairo, Dar es Salaam and Zanzibar, get higher checked allowances.",
      "Your allowance depends on the bundle and route; your ticket shows it.",
    ],
    baggageUrl: "https://www.omanair.com/en/baggage-policy/baggage-allowance",
  },
  guide: {
    eyebrow: "Travel planning",
    title: "Discovering Oman and connecting through Muscat",
    intro: "Muscat is a destination as well as a hub. These points help whether you stay or fly on.",
    points: [
      { title: "Stay a few days", text: "Muscat is close to mountains, desert and coast. Ask us to build a stop in Oman into your trip." },
      { title: "Generous bags to South Asia and East Africa", text: "Oman Air gives higher checked allowances on routes such as Karachi, Mumbai, Dhaka, Dar es Salaam and Zanzibar." },
      { title: "Lounge access", text: "Business Studio and Business Class guests use Oman Air's Muscat departure lounge; in Economy, Sindbad Gold and Silver members can too." },
      { title: "Heathrow Terminal 4", text: "Oman Air's London flights use Heathrow Terminal 4." },
    ],
  },
  faqs: [
    { q: "Does Oman Air still fly from Manchester?", a: "No. Oman Air's Manchester route has ended. Its UK flights now operate from London Heathrow to Muscat." },
    { q: "Is Oman Air part of an alliance?", a: "Yes. Oman Air became a full oneworld member on 30 June 2025." },
    { q: "Does Oman Air's Super Saver fare include a checked bag?", a: "On most routes, Economy Super Saver includes a 7 kg cabin bag only. Comfort and Flex include checked baggage." },
    { q: "Can I fly to Zanzibar with Oman Air?", a: "Yes, with a connection in Muscat. Tell us your dates and we'll quote the whole journey." },
    { q: "What is Business Studio?", a: "Oman Air's newest premium product on its Boeing 787-9s, sold as its own business bundle and including 3 hours of free Wi-Fi." },
  ],
  related: ["qatar-airways", "emirates", "etihad-airways", "kuwait-airways"],
  sources: [
    "https://services.omanair.com/PressRelease/oman-air-brings-back-london-double-daily-starting-october-2025",
    "https://aviationa2z.com/index.php/2026/11/04/qatar-airways-secures-6-heathrow-slots-from-oman-air/",
    "https://www.heathrow.com/departures/terminal-4/flight-details/WY102",
    "https://www.oneworld.com/news/2025-06-30-oneworld-welcomes-oman-air",
    "https://www.omanair.com/en/farebundles",
    "https://www.omanair.com/en/baggage-policy/baggage-allowance",
    "https://www.omanair.com/en/our-fleet/dreamliner-787-9-v1",
    "https://www.omanair.com/en_ca/inflight-connectivity",
    "https://www.omanair.com/en/muscat-first-business-class-departure-lounge",
    "https://en.wikipedia.org/wiki/List_of_Oman_Air_destinations",
  ],
  lastVerified: "2026-11-23",
};

export default omanAir;
