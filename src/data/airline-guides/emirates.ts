import type { AirlineGuide } from "./types";

const emirates: AirlineGuide = {
  slug: "emirates",
  name: "Emirates",
  shortName: "Emirates",
  article: "an",
  iata: "EK",
  accent: ["#D71921", "#1F1F1F"],
  hub: { code: "DXB", city: "Dubai", airport: "Dubai International Airport" },
  loyalty: "Emirates Skywards",

  categories: ["middle-east", "global", "asia"],
  menuGroup: "middle-east",
  menuLine: "Via Dubai",
  cardLine: "Worldwide connections through Dubai, from eight UK airports.",
  regions: ["Africa", "Middle East", "Asia", "Worldwide"],
  markets: ["nigeria", "ghana", "kenya", "south-africa", "zimbabwe", "uganda", "pakistan", "uae", "worldwide"],
  featured: true,

  seo: {
    title: "Emirates Flights from the UK: Routes & Guide",
    description:
      "Explore Emirates flights from the UK, popular routes through Dubai, fare types and baggage guidance. Request a personalised Emirates flight quote.",
  },
  hero: {
    heading: "Discover Emirates flights from the UK",
    intro: "Explore Emirates routes through Dubai, compare journey options and get help finding a flight that suits your plans.",
    image: {
      src: "/images/airline-deals/emirates/hero.jpg",
      alt: "An Emirates Airbus A380 taking off with its landing gear still down",
      credit: "Unsplash ID3ZX0BqnS8 (Tim Dennert), Unsplash Licence",
    },
  },
  journey: [
    { code: "UK", label: "8 UK airports" },
    { code: "DXB", label: "Dubai" },
    { code: "WORLD", label: "Onward" },
  ],
  overview: [
    "Emirates flies to Dubai from London Heathrow, Gatwick and Stansted, Manchester, Birmingham, Newcastle, Glasgow and Edinburgh, so many travellers can start their journey close to home. Every Emirates flight uses Terminal 3 at Dubai International, which keeps connections in one place.",
    "From Dubai, Emirates connects to cities across Africa, South Asia, the Far East and Australia. Schedules were disrupted during the 2026 regional conflict and have largely recovered, so we always confirm the current timetable for your dates.",
  ],
  glance: [
    { label: "Heathrow terminal", value: "Terminal 3" },
    { label: "Cabins", value: "Economy, Premium Economy, Business and First, depending on the aircraft" },
    { label: "Dubai terminal", value: "Terminal 3 for all Emirates flights" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "LGW", city: "London Gatwick" },
    { code: "STN", city: "London Stansted" },
    { code: "MAN", city: "Manchester" },
    { code: "BHX", city: "Birmingham" },
    { code: "NCL", city: "Newcastle" },
    { code: "GLA", city: "Glasgow" },
    { code: "EDI", city: "Edinburgh" },
  ],
  routesTitle: "Where can you fly with Emirates?",
  routesIntro: "Fly nonstop to Dubai, or connect there to Africa, South Asia and beyond. These are popular journeys from the UK.",
  routes: [
    { from: "LHR", to: "DXB", city: "Dubai", country: "UAE", kind: "direct", line: "Emirates' home city, for a holiday, family visit or stopover." },
    { from: "MAN", to: "DXB", city: "Dubai", country: "UAE", kind: "direct", line: "Nonstop from the North West, with A380 flights on the route." },
    { from: "LHR", to: "LOS", city: "Lagos", country: "Nigeria", kind: "connecting", via: "DXB", line: "Nigeria's biggest city, one change in Dubai." },
    { from: "LHR", to: "ACC", city: "Accra", country: "Ghana", kind: "connecting", via: "DXB", line: "Ghana's coastal capital, via Dubai." },
    { from: "LHR", to: "NBO", city: "Nairobi", country: "Kenya", kind: "connecting", via: "DXB", line: "Kenya's capital and the start of a safari." },
    { from: "LHR", to: "JNB", city: "Johannesburg", country: "South Africa", kind: "connecting", via: "DXB", line: "South Africa's business hub, with a Dubai stop." },
    { from: "BHX", to: "ISB", city: "Islamabad", country: "Pakistan", kind: "connecting", via: "DXB", line: "From the Midlands to Pakistan's capital, via Dubai." },
    { from: "MAN", to: "DAC", city: "Dhaka", country: "Bangladesh", kind: "connecting", via: "DXB", line: "Bangladesh's capital, connecting in Dubai." },
    { from: "LHR", to: "HRE", city: "Harare", country: "Zimbabwe", kind: "confirm", line: "Emirates serves Harare via Lusaka. We confirm the current routing." },
  ],
  onboard: {
    intro:
      "Emirates' cabins depend on the aircraft. Its A380s, used on Heathrow and some other UK routes, include Premium Economy; its A350s have Business, Premium Economy and Economy but no First. We confirm what your flight has.",
    cabins: [
      { name: "Economy", text: "Standard seats with ice entertainment, meals and a checked allowance that depends on your fare." },
      { name: "Premium Economy", text: "A larger seat in its own cabin, on the A380 and A350 aircraft that have it." },
      { name: "Business", text: "Lie-flat seats on long-haul aircraft, with access to Emirates' lounges in Dubai." },
      { name: "First", text: "Emirates' private suites, on aircraft that have a First cabin." },
    ],
    extras: [
      "ice inflight entertainment on every flight",
      "Free Starlink Wi-Fi, launched in April 2026, rolling out across the fleet; older aircraft use Emirates' earlier Wi-Fi",
      "Free strollers after security in Dubai Terminal 3 for families who are departing or connecting",
    ],
    image: {
      src: "/images/airline-deals/emirates/onboard.jpg",
      alt: "An Emirates Airbus A380 taxiing past a grass field at a European airport",
      credit: "Unsplash ZDEuiygPxo8 (Nino Steffen), Unsplash Licence",
    },
  },
  fares: {
    intro: "Emirates sells four economy fare types. Each step up adds flexibility, and on weight-based routes more checked baggage.",
    brands: [
      { name: "Special", text: "The lowest economy price, with the most restrictions. Special fares can't be upgraded." },
      { name: "Saver", text: "Affordable, with a little more allowance and flexibility than Special." },
      { name: "Flex", text: "Changes and cancellations are possible for a fee." },
      { name: "Flex Plus", text: "Emirates' fully flexible, unrestricted economy fare." },
    ],
    baggage: [
      "On most routes Emirates uses a weight allowance that rises with the fare type.",
      "Routes to and from Africa and the Americas use a piece allowance instead, and the number of pieces depends on your fare.",
      "Emirates' own tables can differ by route, so we confirm the exact allowance for your ticket.",
    ],
    baggageUrl: "https://www.emirates.com/uk/english/before-you-fly/baggage/checked-baggage/",
  },
  guide: {
    eyebrow: "Connecting via Dubai",
    title: "Planning connections through Dubai",
    intro: "Dubai is one of the world's busiest hubs. These points help make a connection there smooth, especially with family or on a long journey.",
    points: [
      { title: "Everything in Terminal 3", text: "All Emirates flights arrive and depart from Terminal 3 at Dubai International. Follow the Connections signs after landing." },
      { title: "Allow time between concourses", text: "Emirates says moving between concourses A, B and C can take around 30 minutes by train, bus or on foot." },
      { title: "Travelling with children", text: "Free strollers are available after security in Terminal 3, and Emirates offers an unaccompanied minor service with a lounge in Dubai." },
      { title: "Choose your UK airport", text: "With eight UK airports, start where it suits you. We compare fares across nearby airports when your dates are flexible." },
    ],
  },
  faqs: [
    {
      q: "Which UK airports does Emirates fly from?",
      a: "London Heathrow, Gatwick and Stansted, Manchester, Birmingham, Newcastle, Glasgow and Edinburgh. All flights go to Dubai, and we confirm the current schedule for your dates.",
    },
    { q: "Does Emirates fly direct to Dubai from the UK?", a: "Yes. Emirates flies nonstop to Dubai from each of its UK airports. Onward journeys connect in Dubai Terminal 3." },
    {
      q: "What baggage allowance comes with my Emirates fare?",
      a: "It depends on your fare type and route. Most routes use a weight allowance that rises from Special to Flex Plus; Africa and Americas routes use pieces. Your quote states the allowance.",
    },
    { q: "Can I choose my seat on Emirates?", a: "Seat selection depends on your fare type. Tell us if you need seats together and we'll explain the options for your fare." },
    { q: "Can I connect to another destination through Dubai?", a: "Yes. Emirates connects in Dubai to cities across Africa, Asia and Australia. We quote the whole journey on one booking where possible." },
    { q: "What happens if I need to change my Emirates flight?", a: "Flex and Flex Plus fares allow changes (Flex for a fee); Special and Saver are more restricted. We explain your fare's rules before you book." },
  ],
  related: ["qatar-airways", "etihad-airways", "turkish-airlines", "british-airways"],
  sources: [
    "https://www.emirates.com/media-centre/emirates-expands-london-heathrow-schedule-to-48-weekly-flights-ahead-of-winter-rush/",
    "https://www.emirates.com/media-centre/emirates-welcomes-first-a350-to-london/",
    "https://www.emirates.com/media-centre/emirates-returns-to-edinburgh-with-a-daily-a350-service/",
    "https://www.emirates.com/uk/english/destinations/stn/dxb/flights-from-london-stansted-to-dubai",
    "https://www.emirates.com/uk/english/destinations/dxb/bhx/flights-from-dubai-to-birmingham/",
    "https://aviationa2z.com/index.php/2026/04/27/emirates-to-resume-flights-to-these-16-destinations/",
    "https://www.emirates.com/bw/english/help/faq-topics/emirates-skywards/faq/how-do-i-identify-a-special-saver-flex-or-flex-plus-fare-before-i-purchase-a-ticket/69-79872/",
    "https://www.emirates.com/uk/english/before-you-fly/baggage/checked-baggage/",
    "https://www.emirates.com/media-centre/its-time-emirates-iconic-a380-returns-to-dubai-with-world-first-starlink-wi-fi-onboard/",
    "https://www.emirates.com/us/english/family/on-board/travelling-with-children/",
    "https://www.emirates.com/english/before-you-fly/dubai-international-airport/transferring-between-terminals/",
  ],
  lastVerified: "2026-11-23",
};

export default emirates;
