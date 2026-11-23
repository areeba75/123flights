import type { AirlineGuide } from "./types";

const egyptair: AirlineGuide = {
  slug: "egyptair",
  name: "EgyptAir",
  shortName: "EgyptAir",
  article: "an",
  iata: "MS",
  accent: ["#00265D", "#C79E4D"],
  hub: { code: "CAI", city: "Cairo", airport: "Cairo International Airport" },
  alliance: "Star Alliance",
  loyalty: "EGYPTAIR Plus",

  categories: ["africa", "middle-east"],
  menuGroup: "africa",
  menuLine: "Direct to Cairo",
  cardLine: "Egypt's national airline, flying nonstop to Cairo from Heathrow, Manchester and Birmingham.",
  regions: ["Egypt", "North Africa", "Middle East"],
  markets: ["nigeria", "ghana", "uganda", "worldwide"],

  seo: {
    title: "EgyptAir Flights from the UK to Cairo",
    description:
      "EgyptAir flights from Heathrow, Manchester and Birmingham to Cairo, with connections to Luxor, Hurghada and Africa. Cabins, baggage tips and a free quote.",
  },
  hero: {
    heading: "Discover EgyptAir flights from the UK",
    intro: "Fly nonstop to Cairo from London, Manchester or Birmingham, then on to the Nile, the Red Sea or across Africa. We check EgyptAir options for your dates.",
    image: {
      src: "/images/airline-deals/egyptair/hero.jpg",
      alt: "An EgyptAir Airbus A321neo on a runway with its blue Horus tail",
      credit: "Unsplash k_ipGjZGGvU (David Syphers), Unsplash Licence",
    },
  },
  journey: [
    { code: "UK", label: "3 UK airports" },
    { code: "CAI", label: "Cairo" },
    { code: "ONWARD", label: "Egypt & Africa" },
  ],
  overview: [
    "EgyptAir flies nonstop to Cairo from London Heathrow and Manchester, and launched Birmingham flights on 25 October 2026. Cairo is its hub for the rest of Egypt, Africa and the Middle East.",
    "That makes EgyptAir an easy choice for Egypt itself: the pyramids and museums of Cairo, the Nile at Luxor, or the Red Sea at Hurghada. EgyptAir is a Star Alliance member, and its programme is EGYPTAIR Plus.",
  ],
  glance: [
    { label: "Cabins", value: "Business Class and Economy Class" },
    { label: "Newest UK route", value: "Birmingham–Cairo, from 25 Oct 2026" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "MAN", city: "Manchester" },
    { code: "BHX", city: "Birmingham", note: "from 25 Oct 2026" },
  ],
  routesTitle: "Where can you fly with EgyptAir?",
  routesIntro: "Nonstop to Cairo from three UK airports, then connect within Egypt or across Africa.",
  routes: [
    { from: "LHR", to: "CAI", city: "Cairo", country: "Egypt", kind: "direct", line: "The pyramids, the Nile and Egypt's great museums." },
    { from: "MAN", to: "CAI", city: "Cairo", country: "Egypt", kind: "direct", line: "Nonstop from Manchester since 2023." },
    { from: "BHX", to: "CAI", city: "Cairo", country: "Egypt", kind: "direct", line: "EgyptAir's newest UK route, launched in October 2026." },
    { from: "MAN", to: "LXR", city: "Luxor", country: "Egypt", kind: "connecting", via: "CAI", line: "Temples and tombs on the Nile, via Cairo." },
    { from: "MAN", to: "HRG", city: "Hurghada", country: "Egypt", kind: "connecting", via: "CAI", line: "Red Sea diving and beaches." },
    { from: "LHR", to: "LOS", city: "Lagos", country: "Nigeria", kind: "confirm", line: "A connection through Cairo. We confirm current EgyptAir schedules." },
    { from: "LHR", to: "ACC", city: "Accra", country: "Ghana", kind: "confirm", line: "Ghana via Cairo, confirmed when we quote." },
    { from: "LHR", to: "EBB", city: "Entebbe", country: "Uganda", kind: "confirm", line: "Uganda via Cairo, subject to the current schedule." },
  ],
  onboard: {
    intro: "EgyptAir has two cabins: Business Class and Economy Class. Its new Airbus A350-900s, arriving from 2026, bring updated seats and entertainment.",
    cabins: [
      { name: "Economy Class", text: "Baggage follows your fare rules on international routes." },
      { name: "Business Class", text: "Two checked pieces on international routes." },
    ],
    extras: ["Infants get one checked piece of up to 10 kg plus a fold-up stroller"],
    image: {
      src: "/images/airline-deals/egyptair/onboard.jpg",
      alt: "An EgyptAir aircraft parked at a gate, seen through terminal windows",
      credit: "Unsplash p8F33qxWvn4 (Maximilian Bungart), Unsplash Licence",
    },
  },
  fares: {
    intro: "EgyptAir's economy allowance depends on the fare you buy, so we tell you exactly what's included with the fare we quote.",
    baggage: [
      "On international routes, economy checked baggage is 'according to fare rules', so it depends on your fare.",
      "International Business Class includes two checked pieces.",
      "Bags over 32 kg aren't accepted as checked baggage, and codeshare journeys may follow the other airline's rules.",
    ],
    baggageUrl: "https://www.egyptair.com/en/fly/baggage/Pages/baggage-allowance.aspx",
  },
  guide: {
    eyebrow: "Travel planning",
    title: "Exploring Egypt and beyond through Cairo",
    intro: "Cairo is both a destination and EgyptAir's connecting hub. A few things to plan around.",
    points: [
      { title: "Nile and Red Sea connections", text: "EgyptAir connects Cairo with Luxor and Hurghada, so one booking can cover a Nile and Red Sea trip." },
      { title: "Fly from the Midlands", text: "EgyptAir's Birmingham route started on 25 October 2026, alongside Heathrow and Manchester." },
      { title: "Onward to Africa", text: "EgyptAir connects Cairo with cities across Africa. We confirm the current schedule for your route." },
      { title: "Check schedule notices", text: "Some EgyptAir flights were affected by Middle East airspace closures in 2026. We check the latest before quoting." },
    ],
  },
  faqs: [
    { q: "Which UK airports does EgyptAir fly from?", a: "London Heathrow, Manchester and, from 25 October 2026, Birmingham. All fly nonstop to Cairo." },
    { q: "Can I get to Luxor or Hurghada with EgyptAir?", a: "Yes, with a connection in Cairo. We quote the whole trip on one booking." },
    { q: "How much baggage does EgyptAir allow in economy?", a: "On international routes, economy baggage depends on your fare rules. Business Class includes two pieces. Your quote shows your allowance." },
    { q: "Does EgyptAir fly to West Africa?", a: "EgyptAir connects Cairo with several African cities. We confirm current routes and schedules for Lagos, Accra and others when we quote." },
    { q: "Is EgyptAir in an alliance?", a: "Yes, EgyptAir is a Star Alliance member. Its own programme is EGYPTAIR Plus." },
  ],
  related: ["ethiopian-airlines", "royal-jordanian", "turkish-airlines", "saudia"],
  sources: [
    "https://www.egyptair.com/en/fly/baggage/Pages/baggage-allowance.aspx",
    "https://egyptianstreets.com/2026/10/27/egyptair-adds-direct-flights-between-cairo-and-birmingham/",
    "https://mediacentre.manchesterairport.co.uk/egyptair-to-commence-direct-flights-to-cairo-from-manchester-this-summer/",
    "https://runwaygirlnetwork.com/2026/03/egyptair-a350-900-panasonic-avionics/",
    "https://en.wikipedia.org/wiki/EgyptAir",
  ],
  lastVerified: "2026-11-23",
};

export default egyptair;
