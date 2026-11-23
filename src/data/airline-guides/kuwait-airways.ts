import type { AirlineGuide } from "./types";

const kuwait: AirlineGuide = {
  slug: "kuwait-airways",
  name: "Kuwait Airways",
  shortName: "Kuwait Airways",
  article: "a",
  iata: "KU",
  accent: ["#0B4EA2", "#5BA4DB"],
  hub: { code: "KWI", city: "Kuwait City", airport: "Kuwait International Airport" },
  loyalty: "Oasis Club",

  categories: ["middle-east", "asia"],
  menuGroup: "middle-east",
  menuLine: "Via Kuwait City",
  cardLine: "Kuwait's national airline, flying from Heathrow to Kuwait City and on to South Asia, Egypt and Manila.",
  regions: ["Middle East", "South Asia", "Asia"],
  markets: ["pakistan", "worldwide"],

  seo: {
    title: "Kuwait Airways Flights from London",
    description:
      "Kuwait Airways flights from London Heathrow to Kuwait City, with connections to Islamabad, Delhi, Mumbai, Dhaka, Cairo and Manila. Baggage by fare explained.",
  },
  hero: {
    heading: "Discover Kuwait Airways flights from London",
    intro: "Fly from Heathrow to Kuwait City and connect to South Asia, Egypt and the Philippines. We check Kuwait Airways options for your dates.",
    image: {
      src: "/images/airline-deals/kuwait-airways/hero.jpg",
      alt: "A Kuwait Airways Boeing 777-300ER flying against a pale sky",
      credit: "Unsplash yvH82LPxSX8 (Bornil Amin), Unsplash Licence",
    },
  },
  journey: [
    { code: "LHR", label: "London" },
    { code: "KWI", label: "Kuwait City" },
    { code: "ASIA", label: "Onward" },
  ],
  overview: [
    "Kuwait Airways flies between London Heathrow Terminal 4 and Kuwait City. Its operations were disrupted during the 2026 regional conflict; it restarted from Kuwait in April 2026 and has been rebuilding its network since.",
    "From Kuwait City it connects to Pakistan, India, Bangladesh, Egypt and the Philippines. Its frequent flyer programme is Oasis Club, and Silver, Gold and Platinum members get an extra bag.",
  ],
  glance: [
    { label: "Heathrow terminal", value: "Terminal 4" },
    { label: "Kuwait terminal", value: "Terminal 4, Kuwait International" },
    { label: "Cabins", value: "Economy and Business; First and Royal Class on certain aircraft" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "MAN", city: "Manchester", note: "schedule to confirm" },
  ],
  routesTitle: "Where can you fly with Kuwait Airways?",
  routesIntro: "Kuwait Airways is still restoring routes after 2026's disruption. These connections were operating from spring 2026; we confirm schedules for your dates.",
  routes: [
    { from: "LHR", to: "KWI", city: "Kuwait City", country: "Kuwait", kind: "direct", line: "Kuwait's capital, nonstop from Heathrow." },
    { from: "MAN", to: "KWI", city: "Kuwait City", country: "Kuwait", kind: "confirm", line: "Launched in 2022. We confirm whether it's operating on your dates." },
    { from: "LHR", to: "ISB", city: "Islamabad", country: "Pakistan", kind: "connecting", via: "KWI", line: "Pakistan's capital, via Kuwait City." },
    { from: "LHR", to: "DEL", city: "Delhi", country: "India", kind: "connecting", via: "KWI", line: "India's capital with one change." },
    { from: "LHR", to: "COK", city: "Kochi", country: "India", kind: "connecting", via: "KWI", line: "Kerala, popular with families from the UK." },
    { from: "LHR", to: "DAC", city: "Dhaka", country: "Bangladesh", kind: "connecting", via: "KWI", line: "Bangladesh's capital via Kuwait." },
    { from: "LHR", to: "CAI", city: "Cairo", country: "Egypt", kind: "connecting", via: "KWI", line: "Egypt's capital with a Kuwait connection." },
    { from: "LHR", to: "MNL", city: "Manila", country: "Philippines", kind: "connecting", via: "KWI", line: "The Philippines' capital, one change in Kuwait." },
  ],
  onboard: {
    intro: "Kuwait Airways lists Royal Class (777-300 only), First, Business and Economy. The cabins on your London flight depend on the aircraft, so we confirm them when we quote.",
    cabins: [
      { name: "Economy", text: "Sold as Economy Zero Bag, Economy Saver or Economy, with different baggage." },
      { name: "Business", text: "Two checked bags of up to 32 kg each." },
    ],
  },
  fares: {
    intro: "Kuwait Airways' fares are clearly separated by baggage, so it's easy to see what you're paying for.",
    brands: [
      { name: "Economy Zero Bag", text: "Cabin bag only: no checked baggage, except on a few long-haul routes." },
      { name: "Economy Saver", text: "One checked bag of up to 32 kg." },
      { name: "Economy", text: "Two checked bags of 23 kg each." },
      { name: "Business", text: "Two checked bags of 32 kg each." },
    ],
    baggage: [
      "Kuwait Airways uses a piece concept, and Zero Bag fares have no checked bag.",
      "No single piece may weigh more than 32 kg; the maximum total size is 158 cm in Business and Economy.",
      "Oasis Club Silver, Gold and Platinum members get an extra piece.",
    ],
    baggageUrl: "https://kuwaitairways.com/en/is/free-baggage",
  },
  guide: {
    eyebrow: "Connecting via Kuwait",
    title: "Connecting through Kuwait City",
    intro: "Kuwait Airways is a straightforward one-stop option to South Asia. A few points to plan around.",
    points: [
      { title: "Terminal 4 in Kuwait", text: "Kuwait Airways restarted its Kuwait operations from Terminal 4 in April 2026." },
      { title: "A network still returning", text: "Routes are being restored in phases after 2026's disruption. We confirm each connection before quoting." },
      { title: "Choose the right bag fare", text: "Zero Bag is cabin-bag only. For family visits to Pakistan or India, Economy's two-bag allowance is often the better deal." },
      { title: "Check travel advice", text: "Regional conditions changed often during 2026. Check GOV.UK travel advice before you fly." },
    ],
  },
  faqs: [
    { q: "Is Kuwait Airways flying from London?", a: "Yes. Kuwait Airways operates London Heathrow to Kuwait City, having rebuilt its schedule after the 2026 disruption. We confirm current flights for your dates." },
    { q: "Does Kuwait Airways fly from Manchester?", a: "Kuwait Airways launched Manchester flights in 2022, but we couldn't confirm the current schedule. We'll check it when we quote." },
    { q: "What does Economy Zero Bag include?", a: "A cabin bag only: no checked baggage, except on a few long-haul routes. Economy Saver includes one 32 kg bag and Economy two 23 kg bags." },
    { q: "Can I connect to Pakistan or India with Kuwait Airways?", a: "Yes. Kuwait Airways connects through Kuwait City to Islamabad, Delhi, Mumbai, Kochi and more. We confirm the current schedule." },
    { q: "What is Oasis Club?", a: "Kuwait Airways' frequent flyer programme. Silver, Gold and Platinum members get an extra checked bag." },
  ],
  related: ["qatar-airways", "emirates", "oman-air", "pakistan-international-airlines"],
  sources: [
    "https://kuwaitairways.com/en/is/free-baggage",
    "https://www.kuwaitairways.com/en",
    "https://www.heathrow.com/departures/terminal-4/flight-details/KU102",
    "https://www.aeroroutes.com/eng/260330-kuapr26",
    "https://www.aeroroutes.com/eng/260429-kuapr26kwi",
    "https://gulfnews.com/business/aviation/kuwait-airways-resumes-flights-to-17-destinations-as-airspace-reopens-1.500518064",
    "https://mediacentre.manchesterairport.co.uk/the-norths-middle-east-connections-further-strengthen-as-new-direct-route-to-kuwait-from-manchester-is-announced/",
  ],
  lastVerified: "2026-11-23",
};

export default kuwait;
