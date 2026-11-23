import type { AirlineGuide } from "./types";

const pegasus: AirlineGuide = {
  slug: "pegasus-airlines",
  name: "Pegasus Airlines",
  shortName: "Pegasus",
  article: "a",
  iata: "PC",
  accent: ["#E30A17", "#FDB913"],
  hub: { code: "SAW", city: "Istanbul", airport: "Istanbul Sabiha Gökçen International Airport" },
  loyalty: "BolBol",

  categories: ["europe"],
  menuGroup: "europe",
  menuLine: "Low-cost via Istanbul",
  cardLine: "A Turkish low-cost airline flying from several UK airports to Istanbul Sabiha Gökçen and Türkiye's coast.",
  regions: ["Türkiye", "Middle East", "North Africa"],
  markets: ["worldwide"],

  seo: {
    title: "Pegasus Airlines Flights from the UK",
    description:
      "Pegasus low-cost flights from Stansted, Manchester and Edinburgh to Istanbul Sabiha Gökçen, Antalya and beyond. Fare packages and baggage explained clearly.",
  },
  hero: {
    heading: "Discover Pegasus Airlines flights from the UK",
    intro: "Low-cost flights from the UK to Istanbul Sabiha Gökçen and the Turkish coast, with connections beyond. We explain the packages and check Pegasus fares for your dates.",
    image: {
      src: "/images/airline-deals/pegasus-airlines/hero.jpg",
      alt: "A Pegasus Airlines Airbus A320 with its yellow tail taking off from a runway",
      credit: "Unsplash 31kbQoUisF0 (Kasongo Bulobo), Unsplash Licence",
    },
  },
  journey: [
    { code: "UK", label: "UK airport" },
    { code: "SAW", label: "Istanbul SAW" },
    { code: "ONWARD", label: "Onward" },
  ],
  overview: [
    "Pegasus is a Turkish low-cost airline based at Istanbul Sabiha Gökçen, on the Asian side of the city. From the UK it flies from London Stansted, Manchester and Edinburgh, and added London Gatwick for summer 2026.",
    "Fares start low because almost everything is optional. You choose a package (Light, Saver, Saver Plus or Comfort Flex) that decides your bags, seat and flexibility, so the right package matters more than the headline price.",
  ],
  glance: [
    { label: "Airline type", value: "Low-cost, all economy" },
    { label: "Main base", value: "Istanbul Sabiha Gökçen (SAW)" },
    { label: "Onboard entertainment", value: "Fly&Watch, streamed to your own device" },
  ],
  ukAirports: [
    { code: "STN", city: "London Stansted" },
    { code: "MAN", city: "Manchester" },
    { code: "EDI", city: "Edinburgh" },
    { code: "LGW", city: "London Gatwick", note: "summer 2026; winter to confirm" },
  ],
  routesTitle: "Where can you fly with Pegasus?",
  routesIntro: "Nonstop to Istanbul Sabiha Gökçen and Türkiye's coast, plus low-cost connections from SAW. Middle East routes have been disrupted in 2026, so we confirm them.",
  routes: [
    { from: "STN", to: "SAW", city: "Istanbul (Sabiha Gökçen)", country: "Türkiye", kind: "direct", line: "Pegasus' home base on Istanbul's Asian side." },
    { from: "MAN", to: "SAW", city: "Istanbul (Sabiha Gökçen)", country: "Türkiye", kind: "direct", line: "Nonstop to Istanbul from Manchester." },
    { from: "EDI", to: "SAW", city: "Istanbul (Sabiha Gökçen)", country: "Türkiye", kind: "direct", line: "A Scottish link to Istanbul, started in 2025." },
    { from: "STN", to: "AYT", city: "Antalya", country: "Türkiye", kind: "direct", line: "The Turkish Riviera's beaches and old town." },
    { from: "STN", to: "ADB", city: "Izmir", country: "Türkiye", kind: "direct", line: "The Aegean coast and Ephesus." },
    { from: "STN", to: "ESB", city: "Ankara", country: "Türkiye", kind: "direct", line: "Türkiye's capital." },
    { from: "STN", to: "CAI", city: "Cairo", country: "Egypt", kind: "confirm", line: "A low-cost connection via SAW. We confirm the current schedule." },
    { from: "STN", to: "JED", city: "Jeddah", country: "Saudi Arabia", kind: "confirm", line: "Via Istanbul SAW, subject to the current schedule." },
  ],
  onboard: {
    intro: "Pegasus is all economy, with no business class. There are no seat-back screens: instead, you connect your own device to Pegasus Wi-Fi to stream Fly&Watch.",
    cabins: [
      { name: "Economy", text: "Standard seats; Comfort Flex lets you choose extra-legroom XL seats." },
      { name: "Fly&Watch", text: "Films, series and a kids' channel streamed to your own phone or tablet." },
    ],
    image: {
      src: "/images/airline-deals/pegasus-airlines/onboard.jpg",
      alt: "The yellow tail of a Pegasus Airlines aircraft seen through a cabin window",
      credit: "Unsplash 6lpY7vxa9C4 (Zahraa Hassan), Unsplash Licence",
    },
  },
  fares: {
    intro: "Pegasus sells fares as packages. The base price is low; bags, seats and flexibility depend on the package you choose.",
    lowCost: true,
    brands: [
      { name: "Light", text: "An under-seat bag only (40 × 30 × 15 cm, 3 kg) on international flights." },
      { name: "Saver", text: "Adds an 8 kg cabin bag and a checked bag (20 kg on international flights)." },
      { name: "Saver Plus", text: "As Saver, plus standard seat selection and a sandwich." },
      { name: "Comfort Flex", text: "Adds XL seat choice and one fee-free change or refund up to 2 hours before departure." },
    ],
    baggage: [
      "Checked baggage is included only in Saver, Saver Plus and Comfort Flex; Light includes an under-seat bag only.",
      "Extra baggage can be bought; the price depends on the package and route.",
      "On connecting journeys, the package you choose applies to every flight.",
    ],
    baggageUrl: "https://www.flypgs.com/en/pegasus-baggage-allowance",
  },
  guide: {
    eyebrow: "Low-cost travel",
    title: "Understanding low-cost fares and add-ons",
    intro: "Pegasus can be excellent value if you choose the right package. These tips avoid surprises at the airport.",
    points: [
      { title: "Compare the total price", text: "Light has the lowest base price, but adding a bag later can cost more than starting with Saver. We compare the full price for you." },
      { title: "Measure your under-seat bag", text: "Light allows one bag up to 40 × 30 × 15 cm and 3 kg. Anything bigger needs a cabin-bag package." },
      { title: "SAW is not IST", text: "Pegasus uses Sabiha Gökçen on Istanbul's Asian side, not Istanbul Airport (IST). Allow for this if meeting people or connecting." },
      { title: "Need flexibility?", text: "Only Comfort Flex includes a fee-free change or refund (up to 2 hours before departure)." },
    ],
  },
  faqs: [
    { q: "Is Pegasus a low-cost airline?", a: "Yes. Pegasus is a Turkish low-cost airline with an all-economy cabin. You choose a package that decides your bags, seat and flexibility." },
    { q: "Does Pegasus include a checked bag?", a: "Only in the Saver, Saver Plus and Comfort Flex packages (20 kg on international flights). Light includes an under-seat bag only." },
    { q: "Which Istanbul airport does Pegasus use?", a: "Istanbul Sabiha Gökçen (SAW), on the Asian side of the city. It's a different airport from Istanbul Airport (IST)." },
    { q: "Which UK airports does Pegasus fly from?", a: "London Stansted, Manchester and Edinburgh, plus London Gatwick for summer 2026. We confirm the current schedule for your dates." },
    { q: "Can I change a Pegasus booking?", a: "Comfort Flex includes one fee-free change or refund up to 2 hours before departure. Other packages are more restricted." },
  ],
  related: ["turkish-airlines", "egyptair", "royal-jordanian", "british-airways"],
  sources: [
    "https://www.flypgs.com/en/travel-services/flight-services/flight-packages",
    "https://www.flypgs.com/en/press-room/press-releases/pegasus-airlines-expands-its-london-presence-with-daily-direct-london-gatwick-sabiha-gokcen-flights",
    "https://www.flypgs.com/en/countries/flights-from-london-to-turkiye",
    "https://www.flypgs.com/en/campaigns/fly-to-turkiye-from-15taxes",
    "https://www.flypgs.com/en/useful-info/other-info/frequently-asked-questions/the-package-fare-system",
    "https://www.flypgs.com/en/travel-services/flight-services/fly-watch",
    "https://www.flypgs.com/en/press-room/announcement/flight-cancellations-due-to-airspace-restrictions-in-the-middle-east",
  ],
  lastVerified: "2026-11-23",
};

export default pegasus;
