import type { AirlineGuide } from "./types";

const saudia: AirlineGuide = {
  slug: "saudia",
  name: "Saudia",
  shortName: "Saudia",
  article: "a",
  iata: "SV",
  accent: ["#1A4F8B", "#3FA14A"],
  hub: { code: "JED", city: "Jeddah", airport: "King Abdulaziz International Airport" },
  alliance: "SkyTeam",
  loyalty: "AlFursan",

  categories: ["middle-east"],
  menuGroup: "middle-east",
  menuLine: "Direct to Jeddah & Riyadh",
  cardLine: "Saudi Arabia's national airline, flying nonstop from London, Manchester and Birmingham.",
  regions: ["Saudi Arabia", "Middle East", "South Asia"],
  markets: ["pakistan", "worldwide"],

  seo: {
    title: "Saudia Flights from the UK to Saudi Arabia",
    description:
      "Saudia flights from Heathrow, Manchester and Birmingham to Jeddah, Riyadh and Dammam. Fare families, baggage guidance and a free Saudia flight quote.",
  },
  hero: {
    heading: "Discover Saudia flights from the UK",
    intro: "Fly nonstop to Jeddah, Riyadh or Dammam, whether you're travelling for Umrah, family or business. We check Saudia fares for your dates.",
    image: {
      src: "/images/airline-deals/saudia/hero.jpg",
      alt: "A Saudia Boeing 777 taxiing on a snowy airfield",
      credit: "Unsplash Al_eV2AI3Qo (Shui Miles), Unsplash Licence",
    },
  },
  overview: [
    "Saudia, Saudi Arabia's national airline, flies nonstop from London Heathrow to Jeddah, Riyadh and Dammam, and from Manchester and Birmingham to Jeddah. That gives UK travellers a direct choice of all three of the kingdom's main gateways.",
    "Jeddah is Saudia's main base. Saudia is a SkyTeam member, and its frequent flyer programme is AlFursan.",
  ],
  glance: [
    { label: "Main bases", value: "Jeddah (JED) and Riyadh (RUH)" },
    { label: "Heathrow terminal", value: "Terminal 4" },
    { label: "Cabins", value: "Business Class and Guest Class (economy)" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "MAN", city: "Manchester" },
    { code: "BHX", city: "Birmingham" },
  ],
  routesTitle: "Where can you fly with Saudia?",
  routesIntro: "Nonstop flights into Saudi Arabia from three UK airports, plus connections beyond through Jeddah or Riyadh.",
  routes: [
    { from: "LHR", to: "JED", city: "Jeddah", country: "Saudi Arabia", kind: "direct", line: "The Red Sea city and the main gateway for Makkah." },
    { from: "LHR", to: "RUH", city: "Riyadh", country: "Saudi Arabia", kind: "direct", line: "The capital, for business and family visits." },
    { from: "LHR", to: "DMM", city: "Dammam", country: "Saudi Arabia", kind: "direct", line: "The Eastern Province, resumed in 2025. We confirm the schedule." },
    { from: "MAN", to: "JED", city: "Jeddah", country: "Saudi Arabia", kind: "direct", line: "A nonstop Jeddah option from the North West." },
    { from: "BHX", to: "JED", city: "Jeddah", country: "Saudi Arabia", kind: "direct", line: "From the Midlands to Jeddah, launched in 2023." },
    { from: "LHR", to: "ISB", city: "Islamabad", country: "Pakistan", kind: "confirm", line: "Saudia connects to Pakistan through its Saudi hubs. We confirm the routing." },
    { from: "LHR", to: "CAI", city: "Cairo", country: "Egypt", kind: "confirm", line: "Connections to Egypt via Jeddah or Riyadh, confirmed when we quote." },
  ],
  onboard: {
    intro: "Saudia has two cabins on its UK routes: Business Class and Guest Class, its name for economy. Its Boeing 787-9s, for example, have 24 Business and 274 Guest Class seats.",
    cabins: [
      { name: "Guest Class", text: "Saudia's economy cabin, with a 7 kg hand bag on every fare." },
      { name: "Business Class", text: "Saudia's premium cabin on long-haul aircraft." },
    ],
    extras: ["SaudiaBEYOND inflight entertainment", "Wi-Fi from OnAir on connected Boeing 777-300ER and 787-9 aircraft"],
  },
  fares: {
    intro: "Saudia's economy fares come in four families. The entry-level Saver fare has no checked bag, which matters if you're travelling for Umrah or a long family stay.",
    brands: [
      { name: "Saver", text: "Hand baggage only, with no changes." },
      { name: "Basic", text: "Includes one checked bag." },
      { name: "Semi-Flex", text: "More flexibility for changes." },
      { name: "Flex", text: "The most flexible economy fare, with free seat selection." },
    ],
    baggage: [
      "Economy Saver fares include hand baggage only: no checked bag.",
      "Every fare includes a 7 kg hand bag.",
      "Your checked allowance depends on fare family and route; your ticket shows it.",
    ],
    baggageUrl: "https://www.saudia.com/pages/before-flying/baggage/baggage-allowances",
  },
  guide: {
    eyebrow: "Travel planning",
    title: "Planning journeys to Saudi Arabia",
    intro: "Whether you're going for Umrah, family or work, choosing the right gateway and fare makes the trip easier.",
    points: [
      { title: "Choose your gateway", text: "Jeddah is the usual gateway for Makkah, Riyadh suits central Saudi Arabia, and Dammam the Eastern Province." },
      { title: "Avoid the Saver surprise", text: "Saver fares have no checked bag. For Umrah or long stays, ask us to quote Basic or above." },
      { title: "Terminals", text: "Saudia uses Heathrow Terminal 4. Heathrow lists its London–Jeddah flights at Jeddah Terminal 1." },
      { title: "Entry and Umrah requirements", text: "Visa and Umrah rules are set by the Saudi authorities and change. Check official guidance before you book." },
    ],
  },
  faqs: [
    { q: "Which UK airports does Saudia fly from?", a: "London Heathrow (to Jeddah, Riyadh and Dammam), Manchester and Birmingham (both to Jeddah). We confirm the current schedule for your dates." },
    { q: "Does Saudia's Saver fare include a checked bag?", a: "No. Economy Saver is hand baggage only. Basic, Semi-Flex and Flex include checked baggage." },
    { q: "Is Saudia good for Umrah travel from the UK?", a: "Saudia's nonstop flights to Jeddah are a common choice for Umrah. Umrah and visa requirements are set by the Saudi authorities, so check them before booking." },
    { q: "What are Saudia's cabins called?", a: "Business Class and Guest Class, Saudia's name for economy." },
    { q: "Can I connect onward with Saudia?", a: "Yes, through Jeddah or Riyadh to other destinations on Saudia's network. We check the best connection for your trip." },
  ],
  related: ["emirates", "qatar-airways", "egyptair", "pakistan-international-airlines"],
  sources: [
    "https://www.aeroroutes.com/eng/260804-svnw26gb",
    "https://www.aeroroutes.com/eng/260929-sv4q26man",
    "https://aviationweek.com/air-transport/airlines-lessors/saudia-resumes-dammam-london-flights-after-15-years-amid-market",
    "https://airport.birminghamairport.co.uk/latest-news/saudia-launches-three-times-a-week-jeddah-service-from-bhx/",
    "https://www.heathrow.com/departures/terminal-4/flight-details/SV120",
    "https://www.saudia.com/pages/experience/on-board/classes-of-travel",
    "https://www.saudia.com/pages/experience/about-us/our-fleet/boeing-b787-9",
    "https://www.saudia.com/before-flying/travel-information/fare-families",
    "https://entertainment.saudia.com/cabin-classes",
    "https://en.wikipedia.org/wiki/List_of_Saudia_destinations",
  ],
  lastVerified: "2026-11-23",
};

export default saudia;
