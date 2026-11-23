import type { AirlineGuide } from "./types";

const american: AirlineGuide = {
  slug: "american-airlines",
  name: "American Airlines",
  shortName: "American Airlines",
  article: "an",
  iata: "AA",
  accent: ["#0078D2", "#C30019"],
  hub: { code: "DFW", city: "Dallas/Fort Worth", airport: "Dallas/Fort Worth International Airport" },
  alliance: "oneworld",
  loyalty: "AAdvantage",

  categories: ["global"],
  menuGroup: "transatlantic",
  menuLine: "Heathrow to the USA",
  cardLine: "Nonstop flights from Heathrow to American's US hubs, with connections across the Americas.",
  regions: ["USA", "Caribbean", "Latin America"],
  markets: ["worldwide"],

  seo: {
    title: "American Airlines Flights from London",
    description:
      "American Airlines flights from London Heathrow to Dallas, New York, Miami, Charlotte, Chicago and Los Angeles. Cabins, baggage tips and a free flight quote.",
  },
  hero: {
    heading: "Discover American Airlines flights from London",
    intro: "Fly nonstop from Heathrow to the USA, then connect across the Americas. We compare American Airlines fares and cabins for your dates.",
    image: {
      src: "/images/airline-deals/american-airlines/hero.jpg",
      alt: "An American Airlines Boeing 777 flying among white clouds",
      credit: "Unsplash SEOAuicv8ZU (Shui Miles), Unsplash Licence",
    },
  },
  overview: [
    "American Airlines flies from London Heathrow to its main US hubs, including Dallas/Fort Worth, Charlotte, Miami and Philadelphia, as well as New York, Chicago and Los Angeles. From Edinburgh it runs seasonal flights to New York and Philadelphia.",
    "American and British Airways run a transatlantic joint business, so some flights are sold under either airline's code. We always tell you which airline operates each flight.",
  ],
  glance: [
    { label: "Heathrow terminal", value: "Terminal 5, alongside British Airways" },
    { label: "Cabins", value: "Main Cabin, Main Cabin Extra, Premium Economy and Flagship Business" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "EDI", city: "Edinburgh", note: "seasonal" },
  ],
  routesTitle: "Where can you fly with American Airlines?",
  routesIntro: "Nonstop from London to American's US hubs, then on to almost anywhere in the Americas with one connection.",
  routes: [
    { from: "LHR", to: "DFW", city: "Dallas/Fort Worth", country: "USA", kind: "direct", line: "American's biggest hub, for Texas and Mexico." },
    { from: "LHR", to: "JFK", city: "New York", country: "USA", kind: "direct", line: "Several flights a day to New York JFK." },
    { from: "LHR", to: "MIA", city: "Miami", country: "USA", kind: "direct", line: "Florida, and the gateway to the Caribbean and Latin America." },
    { from: "LHR", to: "CLT", city: "Charlotte", country: "USA", kind: "direct", line: "A hub for the US East Coast and South." },
    { from: "LHR", to: "ORD", city: "Chicago", country: "USA", kind: "direct", line: "Chicago O'Hare, for the Midwest." },
    { from: "LHR", to: "LAX", city: "Los Angeles", country: "USA", kind: "direct", line: "Southern California nonstop." },
    { from: "LHR", to: "PHL", city: "Philadelphia", country: "USA", kind: "direct", line: "A smaller East Coast hub." },
    { from: "EDI", to: "JFK", city: "New York", country: "USA", kind: "direct", line: "A seasonal Edinburgh option. We confirm the dates." },
  ],
  onboard: {
    intro: "American's cabins depend on the aircraft. Its newest business seat, the Flagship Suite with a door, is on the Boeing 787-9P and on 777-300ERs as they are refitted.",
    cabins: [
      { name: "Main Cabin", text: "American's economy. Basic Economy fares sit in the same cabin with fewer inclusions." },
      { name: "Main Cabin Extra", text: "Economy seats with extra legroom." },
      { name: "Premium Economy", text: "A larger seat in a separate cabin on long-haul aircraft." },
      { name: "Flagship Business", text: "Lie-flat business class, with Flagship Suites on newer and refitted aircraft." },
    ],
  },
  fares: {
    intro: "On transatlantic routes American sells Basic Economy and Main Cabin fares. The main difference is the checked bag.",
    brands: [
      { name: "Basic Economy", text: "No free checked bag on transatlantic routes; seats for a fee. AAdvantage and oneworld elites keep their bag allowance." },
      { name: "Main Cabin", text: "American's standard economy fare." },
    ],
    baggage: [
      "Basic Economy on transatlantic routes doesn't include a free checked bag.",
      "AAdvantage and oneworld elite members keep their free bag allowances, even on Basic Economy.",
      "Bag fees changed for tickets issued after 17 May 2026, so we confirm costs with your quote.",
    ],
    baggageUrl: "https://www.aa.com/i18n/travel-info/baggage/checked-baggage-policy.jsp",
  },
  guide: {
    eyebrow: "Travel planning",
    title: "Planning a trip to the USA",
    intro: "Flying American from London usually means a hub connection to reach your final city. These tips help.",
    points: [
      { title: "ESTA first", text: "Eligible UK passport holders usually need an ESTA before flying to the US. Check GOV.UK for current requirements." },
      { title: "Pick the right hub", text: "Miami suits the Caribbean and Latin America; Dallas/Fort Worth suits Texas and Mexico; Charlotte the East Coast." },
      { title: "Terminal 5 at Heathrow", text: "American uses Heathrow Terminal 5, alongside British Airways." },
      { title: "Who operates the flight?", text: "With the BA and American joint business, codes are shared. We always show the operating airline." },
    ],
  },
  faqs: [
    { q: "Which UK airports does American Airlines fly from?", a: "London Heathrow year-round, and Edinburgh seasonally to New York and Philadelphia. We confirm what's flying on your dates." },
    { q: "Does American Airlines Basic Economy include a checked bag to the USA?", a: "No. Transatlantic Basic Economy fares don't include a free checked bag, unless you hold AAdvantage or oneworld elite status." },
    { q: "Which Heathrow terminal does American Airlines use?", a: "Terminal 5, the same terminal as British Airways." },
    { q: "Can I earn Avios on American Airlines?", a: "American is a oneworld member, so you can usually earn with oneworld partner programmes such as The British Airways Club. Check the programme rules for your fare." },
    { q: "What is the Flagship Suite?", a: "American's newest business seat, with a door, on the Boeing 787-9P and refitted 777-300ER aircraft." },
  ],
  related: ["british-airways", "delta-air-lines", "virgin-atlantic", "qatar-airways"],
  sources: [
    "https://en.wikipedia.org/wiki/Heathrow_Airport",
    "https://en.wikipedia.org/wiki/American_Airlines",
    "https://aviationa2z.com/index.php/2026/03/10/american-airlines-overhauls-winter-2026-schedule/",
    "https://news.aa.com/news/news-details/2026/Summer-gets-sweeter-with-new-global-routes-from-American-Airlines-NET-RTS-08/default.aspx",
    "https://www.aa.com/pubcontent/en_EU/travel-info/baggage/checked-baggage-policy.html",
    "https://www.aa.com/i18n/travel-info/experience/seats/basic-economy.html",
    "https://thepointsguy.com/airline/reviews/american-airlines-boeing-777-300er-flagship-suites/",
  ],
  lastVerified: "2026-11-23",
};

export default american;
