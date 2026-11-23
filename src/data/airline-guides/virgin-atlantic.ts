import type { AirlineGuide } from "./types";

const virgin: AirlineGuide = {
  slug: "virgin-atlantic",
  name: "Virgin Atlantic",
  shortName: "Virgin Atlantic",
  article: "a",
  iata: "VS",
  accent: ["#DA0530", "#5A2382"],
  hub: { code: "LHR", city: "London", airport: "London Heathrow" },
  alliance: "SkyTeam",
  loyalty: "Flying Club",

  categories: ["europe", "global"],
  menuGroup: "transatlantic",
  menuLine: "Direct to the USA & more",
  cardLine: "A UK long-haul airline flying from Heathrow and Manchester to the USA, Caribbean, Africa and India.",
  regions: ["USA", "Caribbean", "Africa", "India"],
  markets: ["nigeria", "south-africa", "worldwide"],
  featured: true,

  seo: {
    title: "Virgin Atlantic Flights from the UK: Guide",
    description:
      "Virgin Atlantic flights from Heathrow and Manchester to New York, Orlando, Lagos, Johannesburg and Delhi. Economy Light, Classic and Delight explained.",
  },
  hero: {
    heading: "Discover Virgin Atlantic flights from the UK",
    intro: "Fly direct from Heathrow or Manchester to the USA, the Caribbean, Africa and India. We compare Virgin Atlantic fares and cabins for your dates.",
    image: {
      src: "/images/airline-deals/virgin-atlantic/hero.jpg",
      alt: "A Virgin Atlantic Airbus A330 coming in to land over green fields",
      credit: "Unsplash aoT5Suoh5JE (Sachin Amjhad), Unsplash Licence",
    },
  },
  overview: [
    "Virgin Atlantic is a UK long-haul airline with two bases: London Heathrow, where every flight uses Terminal 3, and Manchester, which has direct flights to the USA.",
    "Alongside its US and Caribbean network, Virgin flies direct to Lagos, Johannesburg and Delhi. It joined SkyTeam in 2023 and works closely with Delta on transatlantic routes.",
  ],
  glance: [
    { label: "Heathrow terminal", value: "Terminal 3" },
    { label: "Cabins", value: "Economy, Premium and Upper Class" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "MAN", city: "Manchester" },
  ],
  routesTitle: "Where can you fly with Virgin Atlantic?",
  routesIntro: "All nonstop from the UK. Some routes are seasonal, so we confirm what's flying on your dates.",
  routes: [
    { from: "LHR", to: "LOS", city: "Lagos", country: "Nigeria", kind: "direct", line: "Nonstop to Nigeria's biggest city." },
    { from: "LHR", to: "JNB", city: "Johannesburg", country: "South Africa", kind: "direct", line: "Overnight to South Africa." },
    { from: "LHR", to: "CPT", city: "Cape Town", country: "South Africa", kind: "direct", line: "A seasonal route for the southern summer." },
    { from: "LHR", to: "DEL", city: "Delhi", country: "India", kind: "direct", line: "India's capital, year-round from Heathrow." },
    { from: "LHR", to: "JFK", city: "New York", country: "USA", kind: "direct", line: "The classic transatlantic route." },
    { from: "MAN", to: "JFK", city: "New York", country: "USA", kind: "direct", line: "New York nonstop from Manchester." },
    { from: "MAN", to: "MCO", city: "Orlando", country: "USA", kind: "direct", line: "Theme parks and Florida sunshine from the North." },
    { from: "MAN", to: "ATL", city: "Atlanta", country: "USA", kind: "direct", line: "A gateway to the US South, with Delta connections onward." },
    { from: "LHR", to: "BGI", city: "Barbados", country: "Barbados", kind: "direct", line: "Caribbean beaches, nonstop from Heathrow." },
  ],
  onboard: {
    intro: "Virgin Atlantic has three cabins. Starlink Wi-Fi is rolling out across the fleet, with full roll-out expected by 2027, so availability depends on your aircraft.",
    cabins: [
      { name: "Economy", text: "Sold as Light, Classic and Delight fares (see below)." },
      { name: "Premium", text: "Virgin's premium economy cabin, with more space and its own check-in." },
      { name: "Upper Class", text: "Virgin's business class, including The Retreat Suite on some aircraft." },
    ],
    extras: ["Children's meals can be pre-ordered up to 24 hours before departure", "Kids' entertainment with parental controls available from the crew"],
    image: {
      src: "/images/airline-deals/virgin-atlantic/onboard.jpg",
      alt: "A Virgin Atlantic Airbus A350 flying against a clear blue sky",
      credit: "Unsplash t0lRpx2QVtU (Shui Miles), Unsplash Licence",
    },
  },
  fares: {
    intro: "Virgin Atlantic sells economy in three levels. The key difference for most travellers is the checked bag.",
    brands: [
      { name: "Economy Light", text: "A 10 kg hand bag only: no checked bag." },
      { name: "Economy Classic", text: "A 10 kg hand bag plus one 23 kg checked bag, and a standard seat." },
      { name: "Economy Delight", text: "As Classic, plus an extra-legroom seat, Premium check-in and priority boarding." },
    ],
    baggage: [
      "Economy Light includes hand baggage only.",
      "Economy Classic and Delight include one 23 kg checked bag; some routes allow two.",
      "Seat selection is at check-in, or any time for a fee, on all three economy fares (US bookings differ).",
    ],
    baggageUrl: "https://www.virginatlantic.com/help/categories/070fb328-0c1c-4a04-a2bf-795834008bf1",
  },
  guide: {
    eyebrow: "Travel planning",
    title: "Preparing for transatlantic travel",
    intro: "Most Virgin Atlantic trips cross the Atlantic. A few checks before you fly save stress at the airport.",
    points: [
      { title: "ESTA for the USA", text: "Eligible UK passport holders usually need an ESTA before flying to the US. Check entry requirements on GOV.UK." },
      { title: "Heathrow Terminal 3 timings", text: "Virgin says check-in opens 4 hours and closes 1 hour before departure at Heathrow." },
      { title: "Fly from the North", text: "Manchester has nonstop Virgin flights to New York, Atlanta and Orlando, so no trip to London is needed." },
      { title: "Light means no bag", text: "Economy Light has no checked bag. For a family holiday, Classic is usually the simpler choice." },
    ],
  },
  faqs: [
    { q: "Which UK airports does Virgin Atlantic fly from?", a: "London Heathrow (Terminal 3) and Manchester. Manchester flights go to New York, Atlanta and Orlando, plus seasonal Barbados." },
    { q: "Does Virgin Atlantic fly to Lagos?", a: "Yes, nonstop from London Heathrow. We confirm the schedule for your dates." },
    { q: "Is Virgin Atlantic flying to Dubai?", a: "Not currently. Virgin suspended Dubai for winter 2026 and plans to resume it later; we can quote other airlines meanwhile." },
    { q: "What's the difference between Economy Light, Classic and Delight?", a: "Light has hand baggage only, Classic adds a 23 kg checked bag, and Delight adds an extra-legroom seat, Premium check-in and priority boarding." },
    { q: "Do I need an ESTA to fly to the USA?", a: "Eligible UK passport holders usually need an ESTA. Check the current requirements on GOV.UK before you travel." },
  ],
  related: ["delta-air-lines", "british-airways", "american-airlines", "kenya-airways"],
  sources: [
    "https://www.virginatlanticcargo.com/gb/en/news/winter-2026-update.html",
    "https://www.virginatlantic.com/corporate/media/press-releases/northern-take-off-virgin-atlantic-gears-up-for-busiest-ever-summer-at-manchester-in-2027",
    "https://www.virginatlantic.com/experience/seating",
    "https://www.virginatlantic.com/where-we-fly/asia",
    "https://www.virginatlantic.com/where-we-fly/africa",
    "https://www.virginatlantic.com/en-GB/where-we-fly/europe/uk/london/london-heathrow-airport-guide",
    "https://en.wikipedia.org/wiki/Heathrow_Airport",
  ],
  lastVerified: "2026-11-23",
};

export default virgin;
