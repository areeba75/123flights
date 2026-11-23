import type { AirlineGuide } from "./types";

const kenya: AirlineGuide = {
  slug: "kenya-airways",
  name: "Kenya Airways",
  shortName: "Kenya Airways",
  article: "a",
  iata: "KQ",
  accent: ["#E31B23", "#1F1F1F"],
  hub: { code: "NBO", city: "Nairobi", airport: "Jomo Kenyatta International Airport" },
  alliance: "SkyTeam",
  loyalty: "Asante Rewards",

  categories: ["africa"],
  menuGroup: "africa",
  menuLine: "Direct to Nairobi",
  cardLine: "Kenya's national airline, flying nonstop from London to Nairobi and on across East Africa.",
  regions: ["East Africa", "Southern Africa"],
  markets: ["kenya", "uganda", "south-africa"],
  featured: true,

  seo: {
    title: "Kenya Airways Flights from London",
    description:
      "Kenya Airways flights from Heathrow and Gatwick to Nairobi, with connections to Entebbe, Kigali, Zanzibar and Johannesburg. Baggage tips and a free quote.",
  },
  hero: {
    heading: "Discover Kenya Airways flights from London",
    intro:
      "Fly nonstop to Nairobi, then connect to safari country, the Indian Ocean coast or across East Africa. We check Kenya Airways options for your dates.",
    image: {
      src: "/images/destinations/nairobi.jpg",
      alt: "The Nairobi skyline with the Kenyatta International Convention Centre, Kenya Airways' home city",
      credit: "Unsplash, Unsplash Licence (existing site photo)",
    },
  },
  journey: [
    { code: "LHR", label: "London" },
    { code: "NBO", label: "Nairobi" },
    { code: "EAST", label: "East Africa" },
  ],
  overview: [
    "Kenya Airways links London with Nairobi's Jomo Kenyatta International Airport, its home base, and from there with cities across East and Southern Africa. It flies from Heathrow Terminal 4 and, since July 2025, from Gatwick as well.",
    "The airline belongs to SkyTeam. Its own frequent flyer programme, Asante Rewards, launched in 2023, and elite members get extra baggage on Kenya Airways flights.",
  ],
  glance: [
    { label: "Heathrow terminal", value: "Terminal 4" },
    { label: "Cabins", value: "Economy Class and Business Class" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "LGW", city: "London Gatwick", note: "from Jul 2025; winter schedule to confirm" },
  ],
  routesTitle: "Where can you fly with Kenya Airways?",
  routesIntro: "Nonstop to Nairobi from two London airports, then on to Kenya Airways' network in the region.",
  routes: [
    { from: "LHR", to: "NBO", city: "Nairobi", country: "Kenya", kind: "direct", line: "Kenya's capital and the gateway to its national parks." },
    { from: "LGW", to: "NBO", city: "Nairobi", country: "Kenya", kind: "direct", line: "A Gatwick alternative, launched in 2025. We confirm the current schedule." },
    { from: "LHR", to: "EBB", city: "Entebbe", country: "Uganda", kind: "connecting", via: "NBO", line: "Lake Victoria and the way into Kampala." },
    { from: "LHR", to: "KGL", city: "Kigali", country: "Rwanda", kind: "connecting", via: "NBO", line: "Rwanda's clean, green capital and gorilla country." },
    { from: "LHR", to: "ZNZ", city: "Zanzibar", country: "Tanzania", kind: "connecting", via: "NBO", line: "White-sand beaches after a safari, via Nairobi." },
    { from: "LHR", to: "DAR", city: "Dar es Salaam", country: "Tanzania", kind: "connecting", via: "NBO", line: "Tanzania's largest city on the Indian Ocean." },
    { from: "LHR", to: "JNB", city: "Johannesburg", country: "South Africa", kind: "connecting", via: "NBO", line: "South Africa's business hub, with a Nairobi connection." },
  ],
  onboard: {
    intro:
      "Kenya Airways has two cabins: Economy Class and Business Class. Its Boeing 787 Dreamliners, used on London flights, have a 2-2-2 business cabin and 3-3-3 economy.",
    cabins: [
      { name: "Economy Class", text: "The main cabin on London flights, with checked baggage included on Kenya Airways-operated Africa–Europe routes." },
      { name: "Business Class", text: "Lie-flat seating on the 787 and access to Kenya Airways' lounges in Nairobi." },
    ],
    extras: ["Asante Rewards Silver, Gold and Platinum members get an extra checked bag", "Infants can take one collapsible stroller and one car seat free", "Wi-Fi isn't widely available yet on Kenya Airways flights"],
  },
  fares: {
    intro: "Kenya Airways sells several fare levels, but its published names vary by market, so we confirm the exact fare and its conditions when we quote.",
    baggage: [
      "On Kenya Airways-operated flights between Africa and Europe, the airline's page lists two checked bags in both Economy and Business, with a higher weight limit in Business.",
      "The allowance on your e-ticket is the one that applies, and it can vary by fare and aircraft.",
      "Asante Rewards elite members receive one extra piece.",
    ],
    baggageUrl: "https://www.kenya-airways.com/en/plan/baggage-information/baggage-allowance/",
  },
  guide: {
    eyebrow: "Connecting via Nairobi",
    title: "Connecting through Nairobi",
    intro: "Jomo Kenyatta International (JKIA) is Kenya Airways' base. A little planning makes a Nairobi connection easy.",
    points: [
      { title: "Know your terminal", text: "At JKIA, Kenya Airways' Pride and Simba lounges are in Terminal 1A, the 24-hour Asante Lounge is in 1C and the Msafiri Lounge is in 1D." },
      { title: "Lounge access on economy fares", text: "Kenya Airways sells lounge day passes, subject to availability, if you have a longer wait in Nairobi." },
      { title: "Safari, then the beach", text: "Combine Nairobi with Zanzibar or Dar es Salaam on one Kenya Airways booking." },
      { title: "Heathrow Terminal 4", text: "Kenya Airways' Heathrow flights use Terminal 4; Gatwick flights use the airport's own terminal arrangements, which we confirm." },
    ],
  },
  faqs: [
    { q: "Does Kenya Airways fly direct from London?", a: "Yes. Kenya Airways flies nonstop from London Heathrow and, since July 2025, from London Gatwick to Nairobi. We confirm the schedule for your dates." },
    { q: "Which terminal does Kenya Airways use at Heathrow?", a: "Terminal 4." },
    {
      q: "How much baggage do I get on Kenya Airways?",
      a: "On Kenya Airways-operated flights between Africa and Europe, the airline lists two checked bags in Economy and Business, but your e-ticket shows the allowance that applies. We confirm it with your quote.",
    },
    { q: "Can I connect to Zanzibar, Kigali or Entebbe?", a: "Yes, via Nairobi on Kenya Airways' own flights. Tell us your dates and we'll quote the full journey on one booking." },
    { q: "What is Asante Rewards?", a: "Kenya Airways' frequent flyer programme, launched in 2023. Silver, Gold and Platinum members get an extra checked bag on Kenya Airways flights." },
  ],
  related: ["ethiopian-airlines", "british-airways", "qatar-airways", "emirates"],
  sources: [
    "https://www.heathrow.com/more/contact-us/airline-contacts/Kenya Airways",
    "https://www.kenya-airways.com/en/plan/baggage-information/baggage-allowance/",
    "https://www.kenya-airways.com/en-gb/experience/at-the-airport/lounge-services/",
    "https://www.kenya-airways.com/en/operating-flights-update/",
    "https://www.mediacentre.gatwickairport.com/news/london-gatwick-strengthens-african-connectivity-with-new-kenya-airways-route-to-nairobi-4d471-40f32.html",
    "https://www.aeroroutes.com/eng/260305-kqns26lgw",
    "https://centreforaviation.com/news/kenya-airways-redeploys-777-300er-on-nairobi-london-service-1366573",
    "https://centreforaviation.com/news/kenya-airways-plans-long-haul-wifi-roll-out-1370618",
  ],
  lastVerified: "2026-11-23",
};

export default kenya;
