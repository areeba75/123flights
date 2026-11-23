import type { AirlineGuide } from "./types";

const etihad: AirlineGuide = {
  slug: "etihad-airways",
  name: "Etihad Airways",
  shortName: "Etihad",
  article: "an",
  iata: "EY",
  accent: ["#BD8B13", "#4A4A4A"],
  hub: { code: "AUH", city: "Abu Dhabi", airport: "Zayed International Airport" },
  loyalty: "Etihad Guest",

  categories: ["middle-east", "global", "asia"],
  menuGroup: "middle-east",
  menuLine: "Via Abu Dhabi",
  cardLine: "The UAE's national airline, connecting Heathrow and Manchester with Asia, Africa and Australia via Abu Dhabi.",
  regions: ["Middle East", "Asia", "Africa", "Australia"],
  markets: ["kenya", "south-africa", "pakistan", "uae", "worldwide"],

  seo: {
    title: "Etihad Airways Flights from the UK: Guide",
    description:
      "Etihad Airways flights from Heathrow and Manchester via Abu Dhabi to Pakistan, Asia, Africa and Australia. Fare types, baggage tips and a free Etihad quote.",
  },
  hero: {
    heading: "Discover Etihad Airways flights from the UK",
    intro: "Fly from Heathrow or Manchester to Abu Dhabi and connect onward across Asia, Africa and Australia. We check Etihad fares and connections for your dates.",
    image: {
      src: "/images/airline-deals/etihad-airways/hero.jpg",
      alt: "An Etihad Airways Boeing 787 climbing after take-off against a pale blue sky",
      credit: "Unsplash 0SwjNUwx5E0 (Harry Stanton), Unsplash Licence",
    },
  },
  journey: [
    { code: "UK", label: "London / Manchester" },
    { code: "AUH", label: "Abu Dhabi" },
    { code: "WORLD", label: "Onward" },
  ],
  overview: [
    "Etihad flies to Abu Dhabi from London Heathrow Terminal 4 and from Manchester. Its flights arrive at Terminal A of Zayed International Airport, Abu Dhabi's new main terminal.",
    "Etihad is growing its network: in April 2026 it announced new routes to Lagos and Accra from March 2027. Until those start, we compare Etihad with other airlines for West Africa.",
  ],
  glance: [
    { label: "Heathrow terminal", value: "Terminal 4" },
    { label: "Abu Dhabi terminal", value: "Terminal A, Zayed International" },
    { label: "Cabins", value: "Economy and Business, plus First Apartments and The Residence on A380s" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "MAN", city: "Manchester" },
  ],
  routesTitle: "Where can you fly with Etihad Airways?",
  routesIntro: "Nonstop to Abu Dhabi from London and Manchester, then onward on Etihad's network. These are popular choices from the UK.",
  routes: [
    { from: "LHR", to: "AUH", city: "Abu Dhabi", country: "UAE", kind: "direct", line: "The UAE capital, for a holiday or a stopover." },
    { from: "MAN", to: "AUH", city: "Abu Dhabi", country: "UAE", kind: "direct", line: "A nonstop option from the North of England." },
    { from: "MAN", to: "ISB", city: "Islamabad", country: "Pakistan", kind: "connecting", via: "AUH", line: "Pakistan's capital, one change in Abu Dhabi." },
    { from: "LHR", to: "LHE", city: "Lahore", country: "Pakistan", kind: "connecting", via: "AUH", line: "Punjab's capital for family visits and weddings." },
    { from: "LHR", to: "NBO", city: "Nairobi", country: "Kenya", kind: "connecting", via: "AUH", line: "East Africa's hub city, via Abu Dhabi." },
    { from: "LHR", to: "JNB", city: "Johannesburg", country: "South Africa", kind: "connecting", via: "AUH", line: "South Africa via the Gulf." },
    { from: "LHR", to: "BKK", city: "Bangkok", country: "Thailand", kind: "connecting", via: "AUH", line: "Thailand's capital, a popular Etihad connection." },
    { from: "LHR", to: "SYD", city: "Sydney", country: "Australia", kind: "connecting", via: "AUH", line: "Break the long trip to Australia in Abu Dhabi." },
  ],
  onboard: {
    intro:
      "On Heathrow, Etihad uses the A380 on most flights, with the full range of cabins. Its Boeing 787s have Business and Economy, and some also have First. We confirm the aircraft for your flight.",
    cabins: [
      { name: "Economy", text: "E-BOX entertainment and an allowance set by your fare type." },
      { name: "Business Studios", text: "Etihad's A380 business class, with direct aisle access." },
      { name: "First Apartments", text: "Private spaces on the A380 upper deck." },
      { name: "The Residence", text: "A three-room suite on selected A380 routes, booked as an upgrade from eligible First fares." },
    ],
    extras: [
      "Free Wi-Fi with First, Business Deluxe, Business Comfort and Economy Deluxe fares, and for Etihad Guest Platinum members; packages for others",
      "Priority boarding, children's meals and activity packs for families",
      "Unaccompanied minor service for ages 5 to 11, free when booked in advance",
    ],
  },
  fares: {
    intro: "Etihad's economy fares come in four levels. The biggest difference is checked baggage: the lowest-priced fare doesn't include any.",
    brands: [
      { name: "Basic", text: "Cabin bag only: no checked baggage included." },
      { name: "Value", text: "Adds a checked allowance and some flexibility." },
      { name: "Comfort", text: "A larger allowance and more flexibility." },
      { name: "Deluxe", text: "Etihad's most flexible economy fare, with free Wi-Fi included." },
    ],
    baggage: [
      "Every Etihad fare includes a cabin bag; Economy Basic includes no checked bag.",
      "Etihad changed its allowances for tickets issued from 9 April 2026, so older advice may be out of date.",
      "Your checked allowance depends on fare, route and ticket date; Etihad's baggage calculator shows yours.",
    ],
    baggageUrl: "https://www.etihad.com/en/help/baggage-information/baggage-calculator",
  },
  guide: {
    eyebrow: "Connecting via Abu Dhabi",
    title: "Connecting through Abu Dhabi",
    intro: "Zayed International's Terminal A is Etihad's base. A few practical points for UK travellers passing through.",
    points: [
      { title: "Terminal A", text: "Etihad flights from Heathrow arrive at Terminal A, Zayed International. Etihad's lounges are near gate C27." },
      { title: "Check your fare's bag", text: "Economy Basic has no checked bag. If you're taking gifts or luggage for a long stay, ask us to quote Value or above." },
      { title: "Children travelling alone", text: "Etihad escorts unaccompanied minors to a lounge in Abu Dhabi, with a maximum connection time of 8 hours." },
      { title: "West Africa from 2027", text: "Etihad has announced Lagos and Accra flights from March 2027. Until then, we compare other airlines for West Africa." },
    ],
  },
  faqs: [
    { q: "Which UK airports does Etihad fly from?", a: "London Heathrow (Terminal 4) and Manchester, both nonstop to Abu Dhabi. Etihad's earlier Gatwick and Edinburgh routes have ended." },
    { q: "Does Etihad include checked baggage?", a: "Not on every fare. Economy Basic includes a cabin bag only; Value, Comfort and Deluxe include checked baggage. We tell you which fare we've quoted." },
    { q: "Can I fly the Etihad A380 from London?", a: "Etihad uses the A380 on most of its Heathrow flights, with The Residence, First Apartments, Business Studios and Economy. We confirm the aircraft for your dates." },
    { q: "Does Etihad fly to Lagos or Accra?", a: "Etihad has announced Lagos and Accra routes starting in March 2027. Until then, we can quote other airlines for West Africa." },
    { q: "Is Wi-Fi free on Etihad?", a: "It's free with First, Business Deluxe, Business Comfort and Economy Deluxe fares, and for Etihad Guest Platinum members. Others can buy a package on board." },
  ],
  related: ["emirates", "qatar-airways", "oman-air", "pakistan-international-airlines"],
  sources: [
    "https://www.heathrow.com/departures/terminal-4/flight-details/EY068",
    "https://www.heathrow.com/departures/terminal-4/flight-details/EY064",
    "https://www.etihad.com/en/news/its-time-for-africa-etihad-airways-unveils-six-new-destinations-expanding-footprint-across-the-continent",
    "https://www.etihad.com/en-us/help/faq/fares",
    "https://www.etihad.com/en-us/fly-etihad/our-cabins/the-residence",
    "https://www.etihad.com/en/plan/fly-with-etihad/onboard-services",
    "https://www.etihad.com/en/plan/travel-companion/flying-with-children",
    "https://www.etihad.com/en/plan/travel-companion/unaccompanied-minors",
    "https://en.wikipedia.org/wiki/List_of_Etihad_Airways_destinations",
  ],
  lastVerified: "2026-11-23",
};

export default etihad;
