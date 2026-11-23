import { siteConfig } from "@/config/site";
import type { AirlineGuide } from "./types";

const pia: AirlineGuide = {
  slug: "pakistan-international-airlines",
  name: "Pakistan International Airlines",
  shortName: "PIA",
  article: "a",
  iata: "PK",
  accent: ["#00704A", "#C5A14E"],
  hub: { code: "KHI", city: "Karachi", airport: "Jinnah International Airport" },
  loyalty: "Awards+Plus",

  categories: ["asia"],
  menuGroup: "asia",
  menuLine: "Direct to Pakistan",
  cardLine: "Pakistan's national airline, flying direct from the UK to Islamabad and Lahore again since 2025.",
  regions: ["Pakistan", "South Asia"],
  markets: ["pakistan"],
  featured: true,

  seo: {
    title: "PIA Flights from the UK to Pakistan",
    description:
      "PIA flights from London Heathrow, Manchester and Birmingham to Islamabad and Lahore. Routes, cabins and baggage tips, plus a free PIA flight quote.",
  },
  hero: {
    heading: "Discover PIA flights from the UK",
    intro:
      "Fly direct to Islamabad or Lahore with Pakistan's national airline, then connect onward across Pakistan. We check PIA alongside other options for your dates.",
    image: {
      src: "/images/airline-deals/pakistan-international-airlines/hero.jpg",
      alt: "A Pakistan International Airlines Boeing 777 on final approach with its landing gear down",
      credit: "Unsplash U0ReKqOL6Ss (John McArthur), Unsplash Licence",
    },
  },
  overview: [
    "PIA's UK flights restarted in October 2025, after the UK removed the airline from its Air Safety List in July 2025. Manchester came back first, followed by London Heathrow in March 2026, with Birmingham scheduled to return on 1 December 2026.",
    "For many families the appeal is simple: a nonstop flight from the UK straight into Islamabad or Lahore. From November 2026 some of these flights are operated for PIA by Norse Atlantic Airways, using Norse's Boeing 787 aircraft and crew, while you still travel on a PIA ticket.",
  ],
  glance: [
    { label: "UK flights to", value: "Islamabad (ISB) and Lahore (LHE)" },
    { label: "Cabins", value: "Economy and Executive Economy (Norse-operated flights use Norse's cabin layout)" },
    { label: "Heathrow terminal", value: "Terminal 4" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "MAN", city: "Manchester" },
    { code: "BHX", city: "Birmingham", note: "scheduled from 1 Dec 2026" },
  ],
  routesTitle: "Where can you fly with PIA?",
  routesIntro: "PIA's UK flights go nonstop to Islamabad and Lahore. Other Pakistani cities need a connection, which we arrange on one booking where possible.",
  routes: [
    { from: "LHR", to: "ISB", city: "Islamabad", country: "Pakistan", kind: "direct", line: "The capital and gateway to the north, including Rawalpindi and Azad Kashmir." },
    { from: "LHR", to: "LHE", city: "Lahore", country: "Pakistan", kind: "direct", line: "Punjab's cultural heart, for family visits, weddings and food." },
    { from: "MAN", to: "ISB", city: "Islamabad", country: "Pakistan", kind: "direct", line: "PIA's first route back to the UK, ideal for the North West." },
    { from: "MAN", to: "LHE", city: "Lahore", country: "Pakistan", kind: "direct", line: "A Manchester option for Lahore, added in July 2026." },
    { from: "BHX", to: "ISB", city: "Islamabad", country: "Pakistan", kind: "direct", line: "Scheduled to restart on 1 Dec 2026, for travellers in the Midlands." },
    { from: "LHR", to: "KHI", city: "Karachi", country: "Pakistan", kind: "confirm", line: "Reached with a domestic connection in Pakistan. We confirm the best routing." },
  ],
  onboard: {
    intro:
      "PIA lists two cabins on its international flights: Economy and Executive Economy, a more spacious economy product. On UK flights operated by Norse Atlantic, the seats and service follow Norse's own layout, so we confirm what your flight offers.",
    cabins: [
      { name: "Economy", text: "PIA's standard cabin on UK routes. Meals and baggage depend on your ticket." },
      { name: "Executive Economy", text: "PIA's step-up cabin on international routes, introduced in 2019, which PIA says includes lounge access." },
    ],
    extras: ["Some UK flights are operated for PIA by Norse Atlantic Airways (Boeing 787-9)", "A baby push chair is carried free, subject to the operating airline's rules"],
  },
  fares: {
    intro: "PIA doesn't publish named fare families. What you get depends on the ticket, so we explain it clearly when we quote.",
    baggage: [
      "PIA uses both piece and weight concepts: the allowance printed on your ticket is the one that applies.",
      "PIA's maximum size for a checked bag is 158 cm (length + width + height).",
      "Allowances differ by route and fare, so check before packing gifts for family.",
    ],
    baggageUrl: "https://www.piac.com.pk/experience/baggage/baggage-guide",
  },
  guide: {
    eyebrow: "Travel planning",
    title: "Planning a journey to Pakistan",
    intro: "A few things that make PIA trips smoother, especially around Eid, summer holidays and weddings when demand from the UK is highest.",
    points: [
      { title: "Pick the right UK airport", text: "Heathrow and Manchester both fly to Islamabad and Lahore; Birmingham is scheduled to restart Islamabad flights from 1 Dec 2026." },
      { title: "Who operates your flight", text: "Some PIA flights from the UK are run by Norse Atlantic aircraft and crew. We tell you who operates each flight before you book." },
      { title: "Going beyond Islamabad or Lahore", text: "Karachi, Peshawar and other cities need a domestic connection. Ask us to keep the whole journey on one booking." },
      { title: "Book early for peak dates", text: "Eid, summer and December fill up fast on direct flights. Share your dates early and we can compare PIA with connecting airlines." },
    ],
  },
  faqs: [
    {
      q: "Is PIA flying from the UK again?",
      a: "Yes. PIA restarted UK flights in October 2025 with Manchester to Islamabad, and Heathrow flights returned in March 2026. Birmingham is scheduled to restart on 1 December 2026. We confirm the current schedule for your dates.",
    },
    {
      q: "Which UK airports does PIA fly from?",
      a: "London Heathrow (Terminal 4) and Manchester, with Birmingham scheduled from 1 December 2026. Flights go nonstop to Islamabad and Lahore.",
    },
    {
      q: "Why does my PIA flight say it's operated by Norse Atlantic?",
      a: "From November 2026 some PIA flights on UK routes use Norse Atlantic Airways aircraft and crew under an agreement with PIA. You still book a PIA ticket; the onboard product follows the operating airline. We tell you which airline operates your flight.",
    },
    {
      q: "Can I fly to Karachi with PIA from the UK?",
      a: "There's no nonstop PIA flight from the UK to Karachi at the moment, so you would connect within Pakistan. We check the best connection and whether it can be on one booking.",
    },
    {
      q: "How much baggage can I take on PIA?",
      a: "It depends on your route and ticket, as PIA uses both piece and weight systems. Your quote shows the allowance, and you can check PIA's baggage guide too.",
    },
    {
      q: "Can you quote PIA and other airlines together?",
      a: `Yes. Tell us your dates and we'll compare PIA with connecting options such as Qatar Airways, Emirates or Etihad, or call ${siteConfig.contact.phone}.`,
    },
  ],
  related: ["qatar-airways", "emirates", "etihad-airways", "turkish-airlines"],
  sources: [
    "https://www.piac.com.pk/help-contact/lhr-operation",
    "https://www.piac.com.pk/experience/baggage/baggage-guide",
    "https://www.piac.com.pk/experience/cabins/executive-economy",
    "https://www.heathrow.com/more/contact-us/airline-contacts/Pakistan International Airlines",
    "https://www.dawn.com/news/1946562",
    "https://www.dawn.com/news/2012429",
    "https://www.arabnews.pk/node/2649377",
    "https://tribune.com.pk/story/2638659/pia-to-launch-three-direct-weekly-islamabad-birmingham-flights-from-dec-1",
    "https://www.aeroroutes.com/eng/261021-pknw26uk",
    "https://aviationnews.eu/news/2026/10/norse-atlantic-signs-major-acmi-deal-with-pia-to-supply-boeing-787-dreamliners-for-uk-routes/",
  ],
  lastVerified: "2026-11-23",
};

export default pia;
