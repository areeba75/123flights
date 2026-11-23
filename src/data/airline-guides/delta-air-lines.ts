import type { AirlineGuide } from "./types";

const delta: AirlineGuide = {
  slug: "delta-air-lines",
  name: "Delta Air Lines",
  shortName: "Delta",
  article: "a",
  iata: "DL",
  accent: ["#C01933", "#003366"],
  hub: { code: "ATL", city: "Atlanta", airport: "Hartsfield-Jackson Atlanta International Airport" },
  alliance: "SkyTeam",
  loyalty: "SkyMiles",

  categories: ["global"],
  menuGroup: "transatlantic",
  menuLine: "Heathrow to the USA",
  cardLine: "Nonstop flights from Heathrow to Atlanta, New York and other US hubs, with connections nationwide.",
  regions: ["USA", "Caribbean", "Mexico"],
  markets: ["worldwide"],

  seo: {
    title: "Delta Air Lines Flights from London",
    description:
      "Delta flights from London Heathrow and Edinburgh to Atlanta, New York, Boston, Detroit, Minneapolis and Seattle. Fares, Delta One and a free flight quote.",
  },
  hero: {
    heading: "Discover Delta Air Lines flights from London",
    intro: "Fly nonstop from Heathrow to Delta's US hubs, then connect across America. We compare Delta fares and cabins for your dates.",
    image: {
      src: "/images/airline-deals/delta-air-lines/hero.jpg",
      alt: "A Delta Air Lines jet seen from below, climbing through a blue sky",
      credit: "Unsplash 9skZ1HQG4bg (Adam Young), Unsplash Licence",
    },
  },
  overview: [
    "Delta flies from London Heathrow Terminal 3 to its hubs at Atlanta, New York JFK, Boston, Detroit, Minneapolis, Salt Lake City and Seattle. From Edinburgh it flies to New York, with seasonal Atlanta and Boston flights. Delta stopped flying from Gatwick in 2026.",
    "Delta runs a transatlantic joint venture with Virgin Atlantic and shares Heathrow Terminal 3 with it. SkyMiles members get free Delta Sync Wi-Fi on nearly all flights.",
  ],
  glance: [
    { label: "Heathrow terminal", value: "Terminal 3, with Virgin Atlantic" },
    { label: "Cabins", value: "Delta Main, Delta Comfort, Delta Premium Select and Delta One" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "EDI", city: "Edinburgh", note: "New York year-round; Atlanta and Boston in summer" },
  ],
  routesTitle: "Where can you fly with Delta?",
  routesIntro: "Nonstop from the UK to Delta's US hubs. From each one, Delta connects across the USA, Mexico and the Caribbean.",
  routes: [
    { from: "LHR", to: "ATL", city: "Atlanta", country: "USA", kind: "direct", line: "Delta's home hub, with connections across the South and Caribbean." },
    { from: "LHR", to: "JFK", city: "New York", country: "USA", kind: "direct", line: "New York JFK, with extra flights in summer." },
    { from: "LHR", to: "BOS", city: "Boston", country: "USA", kind: "direct", line: "New England history and universities." },
    { from: "LHR", to: "DTW", city: "Detroit", country: "USA", kind: "direct", line: "A Midwest hub, on Delta's A330-900neo." },
    { from: "LHR", to: "MSP", city: "Minneapolis", country: "USA", kind: "direct", line: "Lakes and the upper Midwest." },
    { from: "LHR", to: "SLC", city: "Salt Lake City", country: "USA", kind: "direct", line: "Mountains, skiing and the national parks." },
    { from: "LHR", to: "SEA", city: "Seattle", country: "USA", kind: "direct", line: "The Pacific North West and onward to Alaska." },
    { from: "EDI", to: "JFK", city: "New York", country: "USA", kind: "direct", line: "Scotland to New York, year-round." },
  ],
  onboard: {
    intro: "Delta has four cabin types on its transatlantic flights. Delta One Suites, with a sliding door, are on every A350-900 and A330-900neo.",
    cabins: [
      { name: "Delta Main", text: "Delta's economy, sold as Main Basic or Main Classic fares." },
      { name: "Delta Comfort", text: "Economy seats with extra legroom (formerly Comfort+)." },
      { name: "Delta Premium Select", text: "Premium economy in its own cabin." },
      { name: "Delta One", text: "Lie-flat business class, with Delta One Suites on A350-900 and A330-900neo aircraft." },
    ],
    extras: ["Delta Sync Wi-Fi, free for SkyMiles members (joining is free) on nearly all flights"],
  },
  fares: {
    intro: "Delta's economy has two main fares for UK travellers: Main Basic and Main Classic. Basic gives up flexibility and seat choice for a lower price.",
    brands: [
      { name: "Main Basic", text: "Seats are assigned after check-in, no SkyMiles earning and limited changes." },
      { name: "Main Classic", text: "Delta's standard economy fare, with seat selection and SkyMiles earning." },
    ],
    baggage: [
      "Delta lists the first checked bag to Europe as included on Classic fares.",
      "Delta says Basic fares typically include one fewer checked bag than Classic on routes with free bags.",
      "Your quote confirms the bags included with your fare.",
    ],
    baggageUrl: "https://www.delta.com/us/en/baggage/overview",
  },
  guide: {
    eyebrow: "Travel planning",
    title: "Planning a trip to the USA with Delta",
    intro: "Delta's US hubs open up the whole country. A few points help UK travellers plan.",
    points: [
      { title: "ESTA first", text: "Eligible UK passport holders usually need an ESTA before flying to the US. Check GOV.UK for current requirements." },
      { title: "Choose your hub", text: "Atlanta suits the South and Caribbean, Salt Lake City the national parks, and Seattle the North West." },
      { title: "Terminal 3 with Virgin", text: "Delta and Virgin Atlantic share Heathrow Terminal 3 and sell each other's flights. We show the operating airline." },
      { title: "Join SkyMiles before you fly", text: "SkyMiles is free to join and unlocks free Delta Sync Wi-Fi on nearly all flights." },
    ],
  },
  faqs: [
    { q: "Which UK airports does Delta fly from?", a: "London Heathrow (Terminal 3) and Edinburgh. Delta stopped flying from Gatwick in 2026." },
    { q: "Is Wi-Fi free on Delta?", a: "Delta Sync Wi-Fi is free for SkyMiles members on nearly all flights. Membership is free." },
    { q: "What's the difference between Main Basic and Main Classic?", a: "Main Basic has seats assigned after check-in, no SkyMiles earning and limited changes. Main Classic is Delta's standard economy fare." },
    { q: "What is Delta One?", a: "Delta's business class. On A350-900 and A330-900neo aircraft it is a suite with a sliding door." },
    { q: "Do I need an ESTA to fly Delta to the USA?", a: "Eligible UK passport holders usually need an ESTA. Check GOV.UK for current entry requirements." },
  ],
  related: ["virgin-atlantic", "american-airlines", "british-airways", "kenya-airways"],
  sources: [
    "https://en.wikipedia.org/wiki/Heathrow_Airport",
    "https://www.aeroroutes.com/eng/260127-dlns26inc",
    "https://corporate.edinburghairport.com/doing-business-with-us/travel-trade-DL-delta-airlines",
    "https://thepointsguy.com/news/delta-air-lines-ends-london-gatwick-flights",
    "https://www.virginatlanticcargo.com/gb/en/news/winter-2026-update.html",
    "https://www.delta.com/us/en/booking-information/fare-classes-and-tickets/fares-and-discounts",
    "https://www.delta.com/us/en/baggage/overview",
    "https://www.delta.com/us/en/onboard/inflight-entertainment/onboard-wifi",
    "https://onemileatatime.com/delta-one-suites",
  ],
  lastVerified: "2026-11-23",
};

export default delta;
