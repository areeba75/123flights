import type { AirlineGuide } from "./types";

const ba: AirlineGuide = {
  slug: "british-airways",
  name: "British Airways",
  shortName: "British Airways",
  article: "a",
  iata: "BA",
  accent: ["#01295F", "#EB2226"],
  hub: { code: "LHR", city: "London", airport: "London Heathrow" },
  alliance: "oneworld",
  loyalty: "The British Airways Club (Avios)",

  categories: ["europe", "global"],
  menuGroup: "europe",
  menuLine: "Direct from London",
  cardLine: "The UK's flag carrier, with direct long-haul flights from London to Africa, Asia and beyond.",
  regions: ["Africa", "Middle East", "South Asia", "Worldwide"],
  markets: ["nigeria", "ghana", "kenya", "south-africa", "pakistan", "uae", "worldwide"],
  featured: true,

  seo: {
    title: "British Airways Flights from London: Guide",
    description:
      "British Airways direct flights from Heathrow and Gatwick to Lagos, Accra, Nairobi, Johannesburg, Islamabad and more. Fare types, baggage tips and a free quote.",
  },
  hero: {
    heading: "Discover British Airways flights from London",
    intro: "Fly direct from London to Africa, the Middle East, South Asia and the Americas. We compare British Airways fares and cabins for your dates.",
    image: {
      src: "/images/airline-deals/british-airways/hero.jpg",
      alt: "A British Airways aircraft climbing into a deep blue sky",
      credit: "Unsplash BeP1qe48WHE (Samuel Hagger), Unsplash Licence",
    },
  },
  overview: [
    "British Airways is the UK's flag carrier and the airline with the widest choice of direct long-haul flights from London. Most of its flights use Heathrow Terminal 5, while some leisure and long-haul routes, including Islamabad and much of the Caribbean, leave from Gatwick.",
    "For many families, BA's appeal is the direct flight: no connection between London and Lagos, Abuja, Accra, Nairobi, Johannesburg or Cape Town. It is a oneworld member, and its loyalty programme, renamed The British Airways Club in April 2025, uses Avios.",
  ],
  glance: [
    { label: "Main base", value: "London Heathrow Terminal 5" },
    { label: "Also flies long-haul from", value: "London Gatwick" },
    { label: "Long-haul cabins", value: "World Traveller, World Traveller Plus, Club and First (selected routes)" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "LGW", city: "London Gatwick", note: "selected long-haul routes" },
  ],
  routesTitle: "Where can you fly with British Airways?",
  routesIntro: "Direct long-haul flights from London that UK travellers ask us about most. Check the departure airport: some leave from Gatwick.",
  routes: [
    { from: "LHR", to: "LOS", city: "Lagos", country: "Nigeria", kind: "direct", line: "Nonstop to Nigeria's biggest city." },
    { from: "LHR", to: "ABV", city: "Abuja", country: "Nigeria", kind: "direct", line: "Direct to Nigeria's capital." },
    { from: "LHR", to: "ACC", city: "Accra", country: "Ghana", kind: "direct", line: "Ghana's capital without a connection." },
    { from: "LHR", to: "NBO", city: "Nairobi", country: "Kenya", kind: "direct", line: "Straight to Kenya's capital and safari gateway." },
    { from: "LHR", to: "JNB", city: "Johannesburg", country: "South Africa", kind: "direct", line: "Overnight to South Africa's business hub." },
    { from: "LHR", to: "CPT", city: "Cape Town", country: "South Africa", kind: "direct", line: "Table Mountain and the winelands, nonstop." },
    { from: "LGW", to: "ISB", city: "Islamabad", country: "Pakistan", kind: "direct", line: "BA's Pakistan route, which leaves from Gatwick." },
    { from: "LHR", to: "DXB", city: "Dubai", country: "UAE", kind: "direct", line: "Resumed in November 2026 after a suspension. We confirm the schedule." },
    { from: "LHR", to: "DEL", city: "Delhi", country: "India", kind: "direct", line: "India's capital, with several BA flights a day." },
  ],
  onboard: {
    intro:
      "On long-haul routes British Airways offers up to four cabins. Club Suite, its business seat with a door, is on most of the long-haul fleet, and BA unveiled new cabins in October 2026 that will roll out over time.",
    cabins: [
      { name: "World Traveller", text: "BA's long-haul economy. Standard fares include a 23 kg checked bag." },
      { name: "World Traveller Plus", text: "Premium economy, with a larger seat in its own cabin." },
      { name: "Club", text: "Business class, with the Club Suite on most long-haul aircraft." },
      { name: "First", text: "BA's top cabin, on selected routes and aircraft." },
    ],
    extras: [
      "Free messaging Wi-Fi for British Airways Club members on connected aircraft",
      "BA began rolling out free Starlink Wi-Fi in 2026, progressively across the fleet",
      "Bassinet seats for babies should be requested in advance",
    ],
    image: {
      src: "/images/airline-deals/british-airways/onboard.jpg",
      alt: "A British Airways aircraft flying past the New York City skyline",
      credit: "Unsplash 9JeXWk5QKnQ (Shui Miles), Unsplash Licence",
    },
  },
  fares: {
    intro: "British Airways' long-haul economy has a no-bag Basic fare and a Standard fare with a bag, plus more flexible options. Choosing the right one matters if you're taking luggage home.",
    brands: [
      { name: "Basic", text: "Hand baggage only: no hold bag, and seats are allocated at check-in unless you pay." },
      { name: "Standard", text: "Includes a 23 kg checked bag in World Traveller, plus hand baggage." },
    ],
    baggage: [
      "Basic long-haul economy fares include no hold baggage; a bag can be added later for a charge.",
      "World Traveller Standard fares include one 23 kg checked bag in addition to hand baggage.",
      "Premium cabins include more; your quote shows the exact allowance.",
    ],
    baggageUrl: "https://www.britishairways.com/information/baggage-essentials/checked-baggage-allowances",
  },
  guide: {
    eyebrow: "Travel planning",
    title: "Choosing between fare types and airports",
    intro: "Direct flights make British Airways an easy choice, but the fare and departure airport can change your trip. Here's what to check.",
    points: [
      { title: "Heathrow or Gatwick?", text: "Most BA flights use Heathrow Terminal 5, but Islamabad and many Caribbean routes leave from Gatwick." },
      { title: "Basic or Standard?", text: "Basic has no hold bag. For family visits with gifts or long stays, Standard is usually better value once a bag is added." },
      { title: "Middle East schedules", text: "BA's Middle East routes changed several times in 2026; Dubai resumed in November. We confirm before quoting." },
      { title: "Collect and spend Avios", text: "The British Airways Club uses Avios, which you can also earn on oneworld partners such as Qatar Airways and American." },
    ],
  },
  faqs: [
    { q: "Does British Airways fly direct to Lagos and Accra?", a: "Yes. BA flies nonstop from London Heathrow to Lagos, Abuja and Accra. We confirm the timetable for your dates." },
    { q: "Which airport does British Airways use for Islamabad?", a: "London Gatwick. BA moved its Islamabad flights from Heathrow to Gatwick in October 2024." },
    { q: "Does a British Airways Basic fare include a suitcase?", a: "No. Long-haul Basic fares include hand baggage only. Standard World Traveller fares include a 23 kg checked bag." },
    { q: "What is Club Suite?", a: "BA's business class seat with a door, fitted on most of its long-haul aircraft. We can check which flights on your dates have it." },
    { q: "Is British Airways flying to Dubai?", a: "Yes. BA resumed London–Dubai flights in November 2026 after a suspension during the regional conflict." },
    { q: "What happened to the Executive Club?", a: "It was renamed The British Airways Club on 1 April 2025. It still uses Avios." },
  ],
  related: ["virgin-atlantic", "kenya-airways", "american-airlines", "qatar-airways"],
  sources: [
    "https://mediacentre.britishairways.com/news/16032026/british-airways-announces-major-winter-2026-expansion",
    "https://mediacentre.britishairways.com/news/17092026/one-country-two-extraordinary-escapes-british-airways-announces-new-tanzania-routes-and-network-update-for-summer-2027",
    "https://mediacentre.britishairways.com/news/06102026/british-airways-reveals-all-new-first-club-suite-world-traveller-plus-and-world-traveller-cabins-as-part-of-its-multi-billion-investment-into-customer-experience",
    "https://mediacentre.britishairways.com/news/30122024/introducing-the-british-airways-club-more-ways-to-earn-tier-points-than-ever-before",
    "https://thenationalnews.com/travel/2026/11/04/british-airways-resumes-london-dubai-flights-after-eight-month-suspension",
    "https://www.lime-management.com/news/islamabad-moves-to-london-gatwick-for-winter-2024",
    "https://www.britishairways.com/travel-partner-connect/en/it/our-products/fares/longhaul-fares",
    "https://britishairways.com/information/entertainment/wifi-on-board",
    "https://londonairtravel.com/british-airways/british-airways-london-heathrow-long-haul-flight-plan",
  ],
  lastVerified: "2026-11-23",
};

export default ba;
