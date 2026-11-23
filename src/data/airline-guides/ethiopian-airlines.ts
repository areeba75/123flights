import { siteConfig } from "@/config/site";
import type { AirlineGuide } from "./types";

const ethiopian: AirlineGuide = {
  slug: "ethiopian-airlines",
  name: "Ethiopian Airlines",
  shortName: "Ethiopian",
  article: "an",
  iata: "ET",
  accent: ["#078930", "#FCDD09", "#DA121A"],
  hub: { code: "ADD", city: "Addis Ababa", airport: "Addis Ababa Bole International Airport" },
  alliance: "Star Alliance",
  loyalty: "ShebaMiles",

  categories: ["africa"],
  menuGroup: "africa",
  menuLine: "Via Addis Ababa",
  cardLine: "Connections from London and Manchester across Africa via Addis Ababa.",
  regions: ["West Africa", "East Africa", "Central Africa"],
  markets: ["nigeria", "ghana", "kenya", "uganda", "zimbabwe"],
  featured: true,

  seo: {
    title: "Ethiopian Airlines Flights from the UK",
    description:
      "Ethiopian Airlines flights from Heathrow and Manchester via Addis Ababa to Lagos, Accra, Entebbe and more. Cabins, baggage tips and a free flight quote.",
  },
  hero: {
    heading: "Explore Africa with Ethiopian Airlines",
    intro:
      "Fly from the UK to Addis Ababa and connect onward across Africa. Share your route and dates, and our travel team will check Ethiopian Airlines options for you.",
    image: {
      src: "/images/airline-deals/ethiopian-airlines/hero.jpg",
      alt: "An Ethiopian Airlines Boeing 787 flying through a clear blue sky",
      credit: "Unsplash FSVsKnd21aA, Unsplash Licence",
    },
  },
  journey: [
    { code: "UK", label: "London / Manchester" },
    { code: "ADD", label: "Addis Ababa" },
    { code: "AFRICA", label: "Onward" },
  ],
  overview: [
    "Ethiopian Airlines connects the UK with dozens of African cities through one hub, Addis Ababa Bole. That makes it a natural choice for journeys to West, East and Central Africa where there's no direct flight from the UK.",
    "It flies from London Heathrow Terminal 2 and from Manchester, and it is a Star Alliance member, so ShebaMiles and partner frequent flyer programmes can both be used.",
  ],
  glance: [
    { label: "UK terminal", value: "Heathrow Terminal 2" },
    { label: "Cabins", value: "Economy and Cloud Nine (business class)" },
    { label: "Hub terminal", value: "International flights use Terminal 2 at Addis Ababa Bole" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "MAN", city: "Manchester" },
  ],
  routesTitle: "Where can you fly with Ethiopian Airlines?",
  routesIntro: "Most journeys connect in Addis Ababa. These are popular destinations from the UK; ask us about any other city on Ethiopian's network.",
  routes: [
    { from: "LHR", to: "ADD", city: "Addis Ababa", country: "Ethiopia", kind: "direct", line: "Ethiopia's highland capital and Ethiopian's home base." },
    { from: "LHR", to: "LOS", city: "Lagos", country: "Nigeria", kind: "connecting", via: "ADD", line: "Energy, food and family in Nigeria's biggest city." },
    { from: "LHR", to: "ABV", city: "Abuja", country: "Nigeria", kind: "connecting", via: "ADD", line: "Nigeria's calm, green capital city." },
    { from: "LHR", to: "ACC", city: "Accra", country: "Ghana", kind: "connecting", via: "ADD", line: "Coastal capital of markets, music and beaches." },
    { from: "LHR", to: "EBB", city: "Entebbe", country: "Uganda", kind: "connecting", via: "ADD", line: "On Lake Victoria, the way into Kampala and Uganda." },
    { from: "LHR", to: "ZNZ", city: "Zanzibar", country: "Tanzania", kind: "connecting", via: "ADD", line: "Spice-island beaches and Stone Town's old streets." },
    { from: "LHR", to: "FIH", city: "Kinshasa", country: "DR Congo", kind: "connecting", via: "ADD", line: "The vast capital on the Congo River." },
    { from: "MAN", to: "ADD", city: "Addis Ababa", country: "Ethiopia", kind: "confirm", line: "Manchester services to Addis Ababa: we confirm whether your flight is nonstop." },
    { from: "LHR", to: "HRE", city: "Harare", country: "Zimbabwe", kind: "confirm", line: "Zimbabwe's leafy capital. We check current Ethiopian connections." },
  ],
  onboard: {
    intro:
      "Ethiopian offers two cabins on long-haul routes: Economy and its business class, Cloud Nine. Cloud Nine seats are fitted on its Boeing 777, 787 and Airbus A350 aircraft.",
    cabins: [
      { name: "Economy", text: "The main cabin on UK flights, with seat-back entertainment on medium and long-haul aircraft." },
      { name: "Cloud Nine", text: "Ethiopian's business class, with access to its lounges at Addis Ababa Bole." },
    ],
    extras: [
      "Films, TV, music, games and 'Sheba Read' digital reading on medium and long-haul flights",
      "Wireless streaming to your own device on selected aircraft",
      "Infants can take one stroller and one car seat free",
    ],
    image: {
      src: "/images/airline-deals/ethiopian-airlines/flight.jpg",
      alt: "An Ethiopian Airlines Airbus A350 climbing after take-off with its landing gear down",
      credit: "Unsplash 3cMe26fVUHw, Unsplash Licence",
    },
  },
  fares: {
    intro: "Ethiopian doesn't publish a fixed fare-family table for UK routes, so we explain the conditions of the exact fare we quote.",
    baggage: [
      "Allowances depend on route and class: some Ethiopian routes use a weight system, others a piece system.",
      "Each checked bag can be up to 158 cm in total dimensions, including handles and wheels.",
      "Infants get a checked allowance too, plus one stroller and one car seat free.",
    ],
    baggageUrl: "https://www.ethiopianairlines.com/information/baggage-information/free-baggage-allowance",
  },
  guide: {
    eyebrow: "Connecting via Addis Ababa",
    title: "Exploring onward African connections",
    intro: "Addis Ababa Bole is the link between the UK and much of Africa on Ethiopian. These points help your connection go smoothly.",
    points: [
      { title: "One hub, many cities", text: "Lagos, Abuja, Accra, Entebbe, Zanzibar and Kinshasa all connect through Addis Ababa on Ethiopian's own flights." },
      { title: "Terminal 2 for international flights", text: "International flights at Bole use Terminal 2, where Ethiopian's lounges and the Skylight in-terminal hotel are located." },
      { title: "Keep it on one ticket", text: "Booking UK to your final city on one Ethiopian ticket keeps the connection protected. We set it up that way when we quote." },
      { title: "London or Manchester", text: "Choose the UK airport that suits you; we check both when your dates allow." },
    ],
  },
  faqs: [
    {
      q: "How can I request an Ethiopian Airlines flight quote?",
      a: `Fill in the quote form at the top of this page with your route, dates and travellers, or call our London team on ${siteConfig.contact.phone}. We check Ethiopian Airlines and other options for your dates and send you a quote.`,
    },
    {
      q: "Which UK airports does Ethiopian Airlines fly from?",
      a: "London Heathrow (Terminal 2) and Manchester. Flights go to Addis Ababa, where you connect onward across Africa.",
    },
    {
      q: "Can I request Economy or Cloud Nine business class?",
      a: "Yes. Choose your preferred cabin in the form or mention it to us. Ethiopian's long-haul cabins are Economy and Cloud Nine; we confirm what's available for your route and dates.",
    },
    {
      q: "How much baggage does Ethiopian Airlines allow?",
      a: "It depends on your route and class: some routes use weight, others pieces. Your quote shows the allowance that applies, and Ethiopian's baggage page has the details.",
    },
    {
      q: "What is it like connecting in Addis Ababa?",
      a: "International flights use Terminal 2 at Addis Ababa Bole, which has Ethiopian's lounges and an in-terminal hotel. Entry and transit rules depend on your passport, so check official guidance before you travel.",
    },
  ],
  related: ["kenya-airways", "egyptair", "turkish-airlines", "qatar-airways"],
  sources: [
    "https://www.heathrow.com/more/contact-us/airline-contacts/Ethiopian Airlines",
    "https://www.ethiopianairlines.com/services/on-board-services/cloud-nine-services",
    "https://www.ethiopianairlines.com/information/baggage-information/free-baggage-allowance",
    "https://www.ethiopianairlines.com/en-et/explore-our-enhanced-routes",
    "https://www.ethiopianairlines.com/ml/services/services-at-the-airport/lounges-at-addis-ababa",
    "https://corporate.ethiopianairlines.com/",
    "https://www.aeroroutes.com/eng/260820-etdec26af",
    "https://mediacentre.manchesterairport.co.uk/manchester-airport-delivers-more-global-connectivity-for-the-north-as-route-to-ethiopia-takes-off/",
  ],
  lastVerified: "2026-11-23",
};

export default ethiopian;
