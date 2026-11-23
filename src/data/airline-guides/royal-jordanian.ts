import type { AirlineGuide } from "./types";

const rj: AirlineGuide = {
  slug: "royal-jordanian",
  name: "Royal Jordanian",
  shortName: "Royal Jordanian",
  article: "a",
  iata: "RJ",
  accent: ["#A0823C", "#2B2B2B"],
  hub: { code: "AMM", city: "Amman", airport: "Queen Alia International Airport" },
  alliance: "oneworld",
  loyalty: "Royal Club",

  categories: ["middle-east"],
  menuGroup: "middle-east",
  menuLine: "Direct to Amman",
  cardLine: "Jordan's national airline, flying from Heathrow and Stansted to Amman and on around the Middle East.",
  regions: ["Jordan", "Middle East", "North Africa"],
  markets: ["worldwide"],

  seo: {
    title: "Royal Jordanian Flights from London",
    description:
      "Royal Jordanian flights from London Heathrow and Stansted to Amman, gateway to Petra and Wadi Rum. Cabins, baggage guidance and a free flight quote.",
  },
  hero: {
    heading: "Discover Royal Jordanian flights from London",
    intro: "Fly nonstop to Amman for Petra, Wadi Rum and the Dead Sea, or connect around the Middle East. We check Royal Jordanian options for your dates.",
    image: {
      src: "/images/airline-deals/royal-jordanian/hero.jpg",
      alt: "The columns of the Temple of Hercules on Amman Citadel, with the city spreading across the hills",
      credit: "Unsplash 4cB7sBA55Pg (Daniel Qura), Unsplash Licence",
    },
  },
  overview: [
    "Royal Jordanian flies nonstop to Amman from London Heathrow and, since 2024, from London Stansted. It also launched Manchester flights in 2024, though that route's current schedule needs checking.",
    "Amman is the gateway to Petra, Wadi Rum and the Dead Sea, and a connecting point for the wider Middle East. Royal Jordanian is a oneworld member; its frequent flyer programme is Royal Club.",
  ],
  glance: [
    { label: "Cabins", value: "Crown Class (business) and Economy; Premium Economy on Stansted A320neo flights" },
    { label: "Aircraft", value: "Boeing 787-9 on Heathrow from April 2026" },
  ],
  ukAirports: [
    { code: "LHR", city: "London Heathrow" },
    { code: "STN", city: "London Stansted" },
    { code: "MAN", city: "Manchester", note: "schedule to confirm" },
  ],
  routesTitle: "Where can you fly with Royal Jordanian?",
  routesIntro: "Nonstop to Amman from London, then on Royal Jordanian's regional network. Regional routes changed during 2026, so we confirm schedules.",
  routes: [
    { from: "LHR", to: "AMM", city: "Amman", country: "Jordan", kind: "direct", line: "Jordan's capital and the start of a Petra trip." },
    { from: "STN", to: "AMM", city: "Amman", country: "Jordan", kind: "direct", line: "A Stansted option, with Premium Economy on the A320neo." },
    { from: "MAN", to: "AMM", city: "Amman", country: "Jordan", kind: "confirm", line: "Launched in 2024; we confirm whether it's flying on your dates." },
    { from: "LHR", to: "JED", city: "Jeddah", country: "Saudi Arabia", kind: "connecting", via: "AMM", line: "Saudi Arabia's Red Sea gateway, via Amman." },
    { from: "LHR", to: "DXB", city: "Dubai", country: "UAE", kind: "connecting", via: "AMM", line: "Dubai with a connection in Amman." },
    { from: "LHR", to: "CAI", city: "Cairo", country: "Egypt", kind: "confirm", line: "Egypt's capital, a short hop from Amman. We confirm the schedule." },
  ],
  onboard: {
    intro: "Royal Jordanian's main cabins are Crown Class and Economy. Its new Boeing 787-9s, on Heathrow from April 2026, have both, and it added Premium Economy on Stansted A320neo flights in March 2026.",
    cabins: [
      { name: "Economy", text: "Sold in several fare brands that differ mainly in baggage." },
      { name: "Premium Economy", text: "On Amman–London Stansted A320neo flights from March 2026." },
      { name: "Crown Class", text: "Royal Jordanian's business class." },
    ],
    extras: ["Wi-Fi on most aircraft, free for Crown Class and some Royal Club tiers", "SkyConnect streaming, plus seat-back screens on 787s and A320neo aircraft", "Kids Zone content and unaccompanied minor care"],
  },
  fares: {
    intro: "Royal Jordanian's economy brands differ mainly in baggage, and its UK routes have their own allowance rules, so we confirm the details for your fare.",
    brands: [
      { name: "Super Saver", text: "The lowest economy brand, with a smaller allowance than other UK economy fares." },
      { name: "Value / Value Plus", text: "Mid-range economy brands with a larger allowance." },
      { name: "Flex", text: "Royal Jordanian's most flexible economy brand." },
    ],
    baggage: [
      "Royal Jordanian uses a piece concept: the allowance depends on fare brand, route and passenger type.",
      "Its baggage page treats UK routes as an exception to its usual Europe rule, with a more generous economy allowance than Super Saver.",
      "Change and refund rules vary by brand; we explain them before you book.",
    ],
    baggageUrl: "https://www.rj.com/en/info-and-tips/baggage-information/checked-luggage",
  },
  guide: {
    eyebrow: "Travel planning",
    title: "Discovering Jordan through Amman",
    intro: "Most UK travellers on Royal Jordanian are heading to Jordan itself. A few tips for planning.",
    points: [
      { title: "Petra, Wadi Rum and the Dead Sea", text: "All are reached overland from Amman. Ask us about flights that give you time to travel on arrival." },
      { title: "Heathrow or Stansted", text: "Stansted flights use the A320neo with Premium Economy; Heathrow uses the larger 787-9." },
      { title: "Check in at the airport", text: "Royal Jordanian says online check-in isn't available on some routes, including its London flights, so allow time at the airport." },
      { title: "Regional changes in 2026", text: "Jordan's airspace closed during the 2026 regional conflict, and some routes still have restrictions. We check before quoting." },
    ],
  },
  faqs: [
    { q: "Which UK airports does Royal Jordanian fly from?", a: "London Heathrow and London Stansted to Amman. Manchester flights launched in 2024; we confirm whether they operate on your dates." },
    { q: "Does Royal Jordanian have Premium Economy?", a: "Yes, on Amman–London Stansted flights operated by the A320neo, introduced in March 2026." },
    { q: "Can I check in online for Royal Jordanian from London?", a: "Royal Jordanian says online check-in isn't available on some routes, including London. Check in at the airport and allow enough time." },
    { q: "How much baggage does Royal Jordanian allow from the UK?", a: "It uses a piece system that depends on fare brand. UK routes have their own, more generous rules than Super Saver fares. Your quote shows the allowance." },
    { q: "Is Royal Jordanian a oneworld airline?", a: "Yes. Royal Jordanian is a oneworld member, and its own frequent flyer programme is Royal Club." },
  ],
  related: ["egyptair", "qatar-airways", "turkish-airlines", "emirates"],
  sources: [
    "https://www.rj.com/en/info-and-tips/baggage-information/checked-luggage",
    "https://www.rj.com/en/fly-rj/economy-class/economy-in-flight-entertainment",
    "https://www.aeroroutes.com/eng/260218-rjns26stn",
    "https://www.aeroroutes.com/eng/251223-rjns26",
    "https://www.manchesterairport.co.uk/flight-operators/royal-jordanian/",
    "https://en.wikipedia.org/wiki/Royal_Jordanian",
    "https://blog.wego.com/royal-jordanian-news/",
  ],
  lastVerified: "2026-11-23",
};

export default rj;
