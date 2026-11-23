import type { AirlineGuide } from "./types";

const turkish: AirlineGuide = {
  slug: "turkish-airlines",
  name: "Turkish Airlines",
  shortName: "Turkish Airlines",
  article: "a",
  iata: "TK",
  accent: ["#C70A0C", "#232B38"],
  hub: { code: "IST", city: "Istanbul", airport: "Istanbul Airport" },
  alliance: "Star Alliance",
  loyalty: "Miles&Smiles",

  categories: ["europe", "global", "asia"],
  menuGroup: "europe",
  menuLine: "Via Istanbul",
  cardLine: "A wide network across Africa, Asia and beyond, connecting through Istanbul from six UK airports.",
  regions: ["Africa", "Middle East", "Asia", "Worldwide"],
  markets: ["nigeria", "ghana", "kenya", "south-africa", "pakistan", "worldwide"],
  featured: true,

  seo: {
    title: "Turkish Airlines Flights from the UK: Guide",
    description:
      "Turkish Airlines flights from six UK airports via Istanbul to Lagos, Accra, Nairobi, Lahore and more. EcoFly to PrimeFly fares, baggage and Touristanbul tips.",
  },
  hero: {
    heading: "Discover Turkish Airlines flights from the UK",
    intro: "Fly from six UK airports to Istanbul and connect across Africa, Asia and the Middle East. We compare Turkish Airlines options for your dates.",
    image: {
      src: "/images/airline-deals/turkish-airlines/hero.jpg",
      alt: "A Turkish Airlines Boeing 737 climbing into a clear blue sky",
      credit: "Unsplash siw-UK8FFiU (Sevcan Alkan), Unsplash Licence",
    },
  },
  journey: [
    { code: "UK", label: "6 UK airports" },
    { code: "IST", label: "Istanbul" },
    { code: "WORLD", label: "Onward" },
  ],
  overview: [
    "Turkish Airlines flies to Istanbul from London Heathrow, Gatwick and Stansted, Manchester, Birmingham and Edinburgh. Stansted is the newest, added in March 2026.",
    "Istanbul Airport connects to a large network across Africa and Asia, which often makes Turkish Airlines a good-value one-stop option to West Africa and Pakistan. With a long layover, its free Touristanbul tour lets you see the city between flights.",
  ],
  glance: [
    { label: "Cabins", value: "Economy and Business; UK routes mostly use narrow-body aircraft" },
    { label: "Istanbul airport", value: "Istanbul Airport (IST), not Sabiha Gökçen" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "LGW", city: "London Gatwick" },
    { code: "STN", city: "London Stansted", note: "from Mar 2026" },
    { code: "MAN", city: "Manchester" },
    { code: "BHX", city: "Birmingham" },
    { code: "EDI", city: "Edinburgh" },
  ],
  routesTitle: "Where can you fly with Turkish Airlines?",
  routesIntro: "Nonstop to Istanbul, then on Turkish Airlines' network. These are journeys UK travellers often ask us to quote.",
  routes: [
    { from: "LHR", to: "IST", city: "Istanbul", country: "Türkiye", kind: "direct", line: "A city break on two continents, or your connection." },
    { from: "MAN", to: "IST", city: "Istanbul", country: "Türkiye", kind: "direct", line: "Nonstop from Manchester." },
    { from: "LHR", to: "LOS", city: "Lagos", country: "Nigeria", kind: "connecting", via: "IST", line: "Nigeria's biggest city, one change in Istanbul." },
    { from: "BHX", to: "ACC", city: "Accra", country: "Ghana", kind: "connecting", via: "IST", line: "From Birmingham to Ghana's capital." },
    { from: "LHR", to: "NBO", city: "Nairobi", country: "Kenya", kind: "connecting", via: "IST", line: "Kenya's capital via Istanbul." },
    { from: "LHR", to: "JNB", city: "Johannesburg", country: "South Africa", kind: "connecting", via: "IST", line: "South Africa with an Istanbul stop." },
    { from: "MAN", to: "LHE", city: "Lahore", country: "Pakistan", kind: "connecting", via: "IST", line: "From Manchester to Punjab's capital." },
    { from: "LHR", to: "ISB", city: "Islamabad", country: "Pakistan", kind: "connecting", via: "IST", line: "Pakistan's capital via Istanbul." },
    { from: "BHX", to: "KHI", city: "Karachi", country: "Pakistan", kind: "connecting", via: "IST", line: "Pakistan's largest city, one change in Istanbul." },
  ],
  onboard: {
    intro: "Turkish Airlines offers Economy and Business. Most UK flights use narrow-body aircraft, and the long-haul onward flights use larger aircraft, so the cabin experience can differ between your two flights.",
    cabins: [
      { name: "Economy", text: "Sold as EcoFly, ExtraFly, FlexFly or PrimeFly, with different bags and flexibility." },
      { name: "Business", text: "Sold as BusinessFly or BusinessPrime." },
    ],
    extras: [
      "Planet inflight entertainment (content varies by aircraft)",
      "Wi-Fi on many aircraft, with free allowances for some Miles&Smiles members",
      "Infant bassinets available, subject to Turkish Airlines' conditions",
    ],
    image: {
      src: "/images/airline-deals/turkish-airlines/onboard.jpg",
      alt: "A Turkish Airlines Boeing 737 on approach with mountains behind",
      credit: "Unsplash KhkHVwv_Inc (Sevcan Alkan), Unsplash Licence",
    },
  },
  fares: {
    intro: "Turkish Airlines sells economy in fare brands from EcoFly to PrimeFly. Higher brands add baggage, seat selection and easier changes.",
    brands: [
      { name: "EcoFly", text: "The most restrictive and lowest-priced economy brand." },
      { name: "ExtraFly", text: "Adds checked baggage and free standard seat selection." },
      { name: "FlexFly", text: "Cheaper or free changes for more flexible plans." },
      { name: "PrimeFly", text: "The most flexible economy brand, with free standard seat selection." },
    ],
    baggage: [
      "Your checked allowance depends on fare brand, cabin and route. Turkish Airlines says the allowance on your booking is the accurate one.",
      "No single checked bag may weigh more than 32 kg.",
      "Bags between 158 and 292 cm in total dimensions are charged as oversized; larger items aren't accepted as checked baggage.",
    ],
    baggageUrl: "https://www.turkishairlines.com/en-gb/any-questions/free-baggage",
  },
  guide: {
    eyebrow: "Connecting via Istanbul",
    title: "Connecting through Istanbul",
    intro: "Istanbul Airport is Turkish Airlines' hub. A long layover can be a bonus rather than a chore.",
    points: [
      { title: "Touristanbul", text: "With an international-to-international layover of 6 to 24 hours, Turkish Airlines offers a free guided city tour with transport and a meal." },
      { title: "Where to sign up", text: "Touristanbul desks are in the arrivals hall and transfer area. Register at least 30 minutes before the tour." },
      { title: "IST, not SAW", text: "Turkish Airlines uses Istanbul Airport (IST). Sabiha Gökçen (SAW) is a different airport, used by Pegasus." },
      { title: "Start nearer home", text: "With six UK airports, you can often avoid the trip to London. We compare them for your dates." },
    ],
  },
  faqs: [
    { q: "Which UK airports does Turkish Airlines fly from?", a: "London Heathrow, Gatwick and Stansted, Manchester, Birmingham and Edinburgh, all to Istanbul Airport." },
    { q: "What is Touristanbul?", a: "A free guided Istanbul tour for passengers connecting between two international Turkish Airlines flights with a layover of 6 to 24 hours. It includes transport, a guide and a meal." },
    { q: "Which Turkish Airlines fare includes a checked bag?", a: "It depends on the fare brand and route. EcoFly is the most restrictive; ExtraFly and above include more. Your quote states the allowance." },
    { q: "Can I fly to Lagos or Accra with Turkish Airlines?", a: "Yes, with one change in Istanbul. We quote the whole journey on one booking." },
    { q: "Is there a weight limit per bag?", a: "Yes. No single checked bag may weigh more than 32 kg, and oversized items have extra charges or aren't accepted." },
  ],
  related: ["pegasus-airlines", "qatar-airways", "emirates", "ethiopian-airlines"],
  sources: [
    "https://aviationweek.com/air-transport/airports-networks/turkish-airlines-adds-third-london-gateway-stansted-flights",
    "https://www.turkishairlines.com/en-gb//flights-from-birmingham-1-to-istanbul",
    "https://www.turkishairlines.com/en-gb/book-flights-to-nigeria",
    "https://www.turkishairlines.com/en-gb/flights-from-london-to-accra",
    "https://www.turkishairlines.com/en-gb/flights-from-london-to-nairobi",
    "https://www.turkishairlines.com/en-gb/flights-from-london-to-johannesburg",
    "https://www.turkishairlines.com/en-gb/flights-from-london-to-lahore",
    "https://www.turkishairlines.com/en-gb/any-questions/free-baggage",
    "https://www.turkishairlines.com/en-us/flights/fly-different/touristanbul/faq/",
    "https://www.turkishairlines.com/en-int/flights/fly-different/inflight-connectivity",
    "https://karryon.com.au/?p=3201181",
  ],
  lastVerified: "2026-11-23",
};

export default turkish;
