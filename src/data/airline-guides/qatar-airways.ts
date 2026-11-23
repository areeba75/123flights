import type { AirlineGuide } from "./types";

const qatar: AirlineGuide = {
  slug: "qatar-airways",
  name: "Qatar Airways",
  shortName: "Qatar Airways",
  article: "a",
  iata: "QR",
  accent: ["#5C0632", "#A7A9AC"],
  hub: { code: "DOH", city: "Doha", airport: "Hamad International Airport" },
  alliance: "oneworld",
  loyalty: "Privilege Club (Avios)",

  categories: ["middle-east", "global", "asia"],
  menuGroup: "middle-east",
  menuLine: "Via Doha",
  cardLine: "Connections through Doha from five UK airports to Africa, South Asia and beyond.",
  regions: ["Africa", "Middle East", "Asia", "Worldwide"],
  markets: ["nigeria", "ghana", "kenya", "south-africa", "zimbabwe", "uganda", "pakistan", "worldwide"],
  featured: true,

  seo: {
    title: "Qatar Airways Flights from the UK: Guide",
    description:
      "Qatar Airways flights from Heathrow, Gatwick, Manchester, Birmingham and Edinburgh via Doha. Fare types, Qsuite, baggage tips and a free flight quote.",
  },
  hero: {
    heading: "Discover Qatar Airways flights from the UK",
    intro: "Fly from five UK airports to Doha and connect across Africa, South Asia and Australia. We compare Qatar Airways options for your dates.",
    image: {
      src: "/images/airline-deals/qatar-airways/hero.jpg",
      alt: "A Qatar Airways Boeing 787 on approach with its landing gear down",
      credit: "Unsplash jufUHfiIbcY (Wolfgang Weiser), Unsplash Licence",
    },
  },
  journey: [
    { code: "UK", label: "5 UK airports" },
    { code: "DOH", label: "Doha" },
    { code: "WORLD", label: "Onward" },
  ],
  overview: [
    "Qatar Airways flies to Doha from London Heathrow, London Gatwick, Manchester, Birmingham and Edinburgh. Its Heathrow flights leave from Terminal 4.",
    "At Hamad International you arrive, transfer and depart in the same terminal building, which suits travellers heading on to Africa or South Asia. Qatar Airways is a oneworld member and uses Avios in its Privilege Club.",
  ],
  glance: [
    { label: "Heathrow terminal", value: "Terminal 4" },
    { label: "Cabins", value: "Economy and Business (Qsuite on selected routes); First on the A380" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "LGW", city: "London Gatwick" },
    { code: "MAN", city: "Manchester" },
    { code: "BHX", city: "Birmingham" },
    { code: "EDI", city: "Edinburgh" },
  ],
  routesTitle: "Where can you fly with Qatar Airways?",
  routesIntro: "Nonstop to Doha, then on Qatar Airways' network. These are some of the journeys UK travellers ask us about most.",
  routes: [
    { from: "LHR", to: "DOH", city: "Doha", country: "Qatar", kind: "direct", line: "Qatar's capital, a stopover or a destination." },
    { from: "LHR", to: "LOS", city: "Lagos", country: "Nigeria", kind: "connecting", via: "DOH", line: "Nigeria's commercial capital, via Doha." },
    { from: "MAN", to: "ABV", city: "Abuja", country: "Nigeria", kind: "connecting", via: "DOH", line: "From Manchester to Nigeria's capital." },
    { from: "LHR", to: "ACC", city: "Accra", country: "Ghana", kind: "connecting", via: "DOH", line: "Ghana's capital with one change in Doha." },
    { from: "LHR", to: "NBO", city: "Nairobi", country: "Kenya", kind: "connecting", via: "DOH", line: "Kenya's capital and safari gateway." },
    { from: "LHR", to: "HRE", city: "Harare", country: "Zimbabwe", kind: "connecting", via: "DOH", line: "Zimbabwe's capital, via Doha." },
    { from: "BHX", to: "ISB", city: "Islamabad", country: "Pakistan", kind: "connecting", via: "DOH", line: "From Birmingham to Pakistan's capital." },
    { from: "MAN", to: "DAC", city: "Dhaka", country: "Bangladesh", kind: "connecting", via: "DOH", line: "Bangladesh's capital with a Doha connection." },
    { from: "EDI", to: "JNB", city: "Johannesburg", country: "South Africa", kind: "connecting", via: "DOH", line: "From Scotland to South Africa via Doha." },
  ],
  onboard: {
    intro: "Qatar Airways' cabins depend on the aircraft. Its Qsuite business class is fitted on selected routes and aircraft only, and First is on the A380. We confirm what your flight offers.",
    cabins: [
      { name: "Economy", text: "Oryx One entertainment and a 7 kg cabin bag on every economy fare." },
      { name: "Business", text: "Lie-flat seats, with Qsuite (private suites with doors) on selected routes and aircraft." },
    ],
    extras: [
      "Free Starlink Wi-Fi from gate to gate on selected aircraft, rolling out across the wide-body fleet",
      "Free seat selection for passengers travelling with an infant",
      "Play areas, parents' rooms and family toilets at Hamad International",
    ],
    image: {
      src: "/images/airline-deals/qatar-airways/onboard.jpg",
      alt: "A Qatar Airways Boeing 787 on an airport apron with hills behind",
      credit: "Unsplash ZJIDILVKKRk (Sevcan Alkan), Unsplash Licence",
    },
  },
  fares: {
    intro: "Qatar Airways sells four economy fare types. They mainly differ in how easily you can change your plans.",
    brands: [
      { name: "Lite", text: "The lowest fare: no changes or cancellations, and fewer bags on piece-based routes." },
      { name: "Classic", text: "Changes allowed for a fee." },
      { name: "Convenience", text: "One free change, plus standard seat selection." },
      { name: "Comfort", text: "Fully flexible, with standard seat selection." },
    ],
    baggage: [
      "On most routes Qatar Airways uses a weight allowance by fare type, with no limit on pieces within the total.",
      "Routes to and from Africa and the Americas use a piece allowance, and Lite has fewer pieces than other economy fares.",
      "Every economy fare includes one 7 kg cabin bag.",
    ],
    baggageUrl: "https://www.qatarairways.com/en-gb/baggage/allowance.html",
  },
  guide: {
    eyebrow: "Connecting via Doha",
    title: "Connecting through Doha",
    intro: "Hamad International is built for connections. Here's what UK travellers find useful.",
    points: [
      { title: "One terminal", text: "You arrive, transfer and depart in the same terminal building at Hamad International, with transfer halls at concourses A to D." },
      { title: "Long connection?", text: "Qatar Airways offers transit accommodation (free or paid) on some itineraries, subject to its conditions. Ask us when we quote." },
      { title: "Piece allowance to Africa", text: "Flights to and from Africa use a piece allowance, which is useful when you're taking several bags home." },
      { title: "Collect Avios", text: "Qatar Airways' Privilege Club uses Avios, the same currency as British Airways, and it's a oneworld member." },
    ],
  },
  faqs: [
    { q: "Which UK airports does Qatar Airways fly from?", a: "London Heathrow (Terminal 4), London Gatwick, Manchester, Birmingham and Edinburgh, all nonstop to Doha. Schedules changed during 2026, so we confirm current flights." },
    { q: "Is Qsuite available on my flight?", a: "Qsuite is on selected routes and aircraft only. Tell us you'd like it and we'll check which flights on your dates have it." },
    { q: "What are Qatar Airways' economy fare types?", a: "Lite, Classic, Convenience and Comfort. They differ mainly in change and cancellation rules; Convenience and Comfort include standard seat selection." },
    { q: "How much baggage can I take to Africa with Qatar Airways?", a: "Africa routes use a piece allowance, and the number of pieces depends on your fare. Your quote shows the allowance for your ticket." },
    { q: "Does Qatar Airways have free Wi-Fi?", a: "Free Starlink Wi-Fi is available gate to gate on selected aircraft and is being rolled out across the wide-body fleet." },
    { q: "Can I break my journey in Doha?", a: "Yes, you can ask us to include a stop in Doha. Transit and entry rules depend on your passport, so check official guidance before travel." },
  ],
  related: ["emirates", "etihad-airways", "british-airways", "turkish-airlines"],
  sources: [
    "https://www.ttgmedia.com/travel-industry-news/qatar-airways-ramps-uk-irish-schedule-amid-tentative-us-iran-truce",
    "https://www.arabianbusiness.com/business/transport/qatar-airways-2026-flights",
    "https://www.heathrow.com/departures/terminal-4/flight-details/QR008",
    "https://www.qatarairways.com/tradeportal/en-bh/Landing_Pages/Adjustments-to-fare-attributes.html",
    "https://www.qatarairways.com/en-gb/baggage/allowance.html",
    "https://www.qatarairways.com/en-us/onboard/business-class.html",
    "https://www.qatarairways.com/en-us/journeys/inspire/qatar-airways-inflight-wifi-starlink-connectivity.html",
    "https://www.qatarairways.com/en/family/children-at-hia.html",
    "https://dohahamadairport.com/airport-guide/at-the-airport/transfers",
    "https://www.qatarairways.com/en/hia-hamad-international-airport/transit-accommodation.html",
    "https://en.wikipedia.org/wiki/List_of_Qatar_Airways_destinations",
  ],
  lastVerified: "2026-11-23",
};

export default qatar;
