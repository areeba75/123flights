import type { Faq } from "@/components/faq/FaqSection";

/**
 * Travel-purpose pages (/flights-for/[purpose], rebuilt 15 Dec 2026 to be image-led with very little text): the
 * detail page behind each tile of the homepage "Whatever the trip, we'll plan it with you" band (`travelPurposes` in
 * src/data/home.ts; same id = URL slug).
 *
 * Content rules (CLAUDE.md): no prices, availability, fare rules, baggage allowances, "cheapest" or urgency claims;
 * airline-specific rules are never stated ("we confirm them in your quote"); entry rules point to GOV.UK. Special
 * assistance is general: we pass your needs to the airline, we do not promise a service. Keep every line SHORT.
 */
export type PurposeIcon =
  | "users"
  | "calendar"
  | "luggage"
  | "shield"
  | "clock"
  | "refresh"
  | "armchair"
  | "route"
  | "pin"
  | "accessibility"
  | "baby"
  | "user";

export type PurposeGuide = {
  id: string;
  seo: { title: string; description: string };
  /** H1 = `h1` + lime italic `h1Highlight`. */
  h1: string;
  h1Highlight: string;
  /** One short line under the H1. */
  intro: string;
  image: string;
  imageAlt: string;
  /** Four tiles: icon, 2–3 word title, one short line. */
  tips: { icon: PurposeIcon; title: string; text: string }[];
  /** Optional photo cards: airport code + a very short line. */
  destinations?: { code: string; note: string }[];
  /** Headline of the closing photo band. */
  ctaTitle: string;
  faqs: Faq[];
};

const howItWorks: Faq = {
  q: "How do I get a quote?",
  a: "Tell us your route, dates and travellers. Our UK team sends you options. Free, no obligation.",
};

export const purposeGuides: PurposeGuide[] = [
  {
    id: "family",
    seo: {
      title: "Flights to Visit Family from the UK",
      description:
        "Flights home to visit family, from short trips to long stays. Tell us your route and dates and our UK team will compare options. Free quote, no obligation.",
    },
    h1: "Flights to visit family",
    h1Highlight: "from the UK",
    intro: "Trips home, school holidays and long stays.",
    image: "/images/flights/family-gate.jpg",
    imageAlt: "A father and his young child watching an aircraft through the windows of an airport gate",
    tips: [
      { icon: "users", title: "Add everyone", text: "Adults, children and infants." },
      { icon: "calendar", title: "Long stay?", text: "Tell us your return plans." },
      { icon: "clock", title: "School holidays", text: "Ask early for more choice." },
      { icon: "luggage", title: "Gifts and bags", text: "We confirm baggage in your quote." },
    ],
    destinations: [
      { code: "LOS", note: "Trips home and reunions" },
      { code: "ACC", note: "Family visits and celebrations" },
      { code: "NBO", note: "A gateway for Kenya" },
      { code: "JNB", note: "A gateway for South Africa" },
    ],
    ctaTitle: "Ready to plan your trip home?",
    faqs: [
      { q: "Can I fly into one airport and back from another?", a: "Often, yes. Tell us where and we will look at options." },
      { q: "My return date is not fixed. Can you help?", a: "Yes. Tell us the dates you are considering and we explain the conditions." },
      { q: "Do I need to check entry rules?", a: "Yes. Check GOV.UK foreign travel advice for your destination before you travel." },
      howItWorks,
    ],
  },
  {
    id: "celebration",
    seo: {
      title: "Wedding & Celebration Flights from the UK",
      description:
        "Flights for weddings and celebrations abroad. Tell us your event dates and who is travelling and our UK team will compare options. Free, no-obligation quote.",
    },
    h1: "Flights for weddings & celebrations",
    h1Highlight: "from the UK",
    intro: "Getting everyone there on the same dates.",
    image: "/images/destinations/lagos.jpg",
    imageAlt: "The Lekki-Ikoyi Link Bridge in Lagos lit up at night",
    tips: [
      { icon: "calendar", title: "Event date first", text: "We plan flights around it." },
      { icon: "users", title: "Travelling together", text: "Tell us the size of your party." },
      { icon: "clock", title: "Ask early", text: "Event seasons are busy." },
      { icon: "luggage", title: "Outfits and gifts", text: "Baggage varies by fare." },
    ],
    destinations: [
      { code: "LOS", note: "Weddings and family events" },
      { code: "ACC", note: "Celebrations and reunions" },
      { code: "ISB", note: "Weddings and family visits" },
      { code: "LHE", note: "Weddings and celebrations" },
    ],
    ctaTitle: "Planning the big day?",
    faqs: [
      { q: "Can everyone travel on the same flights?", a: "We look at options for the whole party. Ask early for more choice." },
      { q: "Can some guests travel on different dates?", a: "Yes. Tell us who goes when and we quote it together." },
      { q: "What if the event date changes?", a: "Fare conditions vary. We explain them in your quote." },
      howItWorks,
    ],
  },
  {
    id: "business",
    seo: {
      title: "Business Flights from the UK",
      description:
        "Business flights with tight schedules and flexible options. Tell us your route and dates and our UK team will compare airlines. Free, no-obligation quote.",
    },
    h1: "Business flights",
    h1Highlight: "from the UK",
    intro: "Flexible fares and tight schedules.",
    image: "/images/destinations/dubai.jpg",
    imageAlt: "The Dubai skyline with tall towers",
    tips: [
      { icon: "clock", title: "Your timings", text: "Meeting times, arrival dates." },
      { icon: "refresh", title: "Flexibility", text: "We explain the change rules." },
      { icon: "armchair", title: "Cabin choice", text: "Economy to business." },
      { icon: "shield", title: "Documents", text: "Check GOV.UK entry rules." },
    ],
    destinations: [
      { code: "DXB", note: "A major onward hub" },
      { code: "LOS", note: "Business in Nigeria" },
      { code: "JNB", note: "Business in South Africa" },
      { code: "NBO", note: "Business in Kenya" },
    ],
    ctaTitle: "Need flights that fit your schedule?",
    faqs: [
      { q: "Can I change my flights?", a: "It depends on the airline and fare. We explain the options in your quote." },
      { q: "Can you quote one-way or multi-city?", a: "Yes. Tell us each leg." },
      { q: "Do you offer corporate accounts?", a: "Ask our team about your needs." },
      howItWorks,
    ],
  },
  {
    id: "students",
    seo: {
      title: "Student Flights from the UK",
      description:
        "Flights for students: term dates, one-way journeys and extra bags. Tell us your route and dates and our UK team will compare options. Free quote.",
    },
    h1: "Student flights",
    h1Highlight: "from the UK",
    intro: "Term dates, one-way flights and extra bags.",
    image: "/images/flights/window-sunset.jpg",
    imageAlt: "A plane wing and sunset seen through an aircraft window",
    tips: [
      { icon: "calendar", title: "Term dates", text: "We plan around them." },
      { icon: "route", title: "One-way or return", text: "We explain both." },
      { icon: "luggage", title: "Extra bags", text: "Allowances vary by fare." },
      { icon: "shield", title: "Documents", text: "Check visa and entry rules." },
    ],
    destinations: [
      { code: "LOS", note: "Travelling home" },
      { code: "ACC", note: "Travelling home" },
      { code: "NBO", note: "Travelling home" },
    ],
    ctaTitle: "Heading home for term break?",
    faqs: [
      { q: "Can I book a one-way flight?", a: "Tell us and we look at options. Check entry rules, as some need onward travel." },
      { q: "How much baggage can I take?", a: "It depends on the airline and fare. We confirm it in your quote." },
      { q: "Should I ask early?", a: "Start and end of term are busy, so earlier is better." },
      howItWorks,
    ],
  },
  {
    id: "group",
    seo: {
      title: "Group & Multi-City Flights from the UK",
      description:
        "Travelling in a group or visiting several cities? Tell us your travellers and stops and our UK team will compare options. Free, no-obligation quote.",
    },
    h1: "Group & multi-city flights",
    h1Highlight: "from the UK",
    intro: "Several travellers or several stops.",
    image: "/images/destinations/worldwide.jpg",
    imageAlt: "A view over the world from an aircraft",
    tips: [
      { icon: "users", title: "Group size", text: "Tell us early." },
      { icon: "route", title: "Every stop", text: "List each city and date." },
      { icon: "pin", title: "Different airports", text: "Leave from different UK airports." },
      { icon: "clock", title: "Ask early", text: "Groups need more notice." },
    ],
    ctaTitle: "Planning a trip for a group?",
    faqs: [
      { q: "Can everyone travel on the same flights?", a: "We look at options for the whole group. Ask early for more choice." },
      { q: "Can I fly in to one city and home from another?", a: "Often, yes. Send us your route and dates." },
      { q: "How many travellers can I include?", a: "Tell us the number and we say what is possible." },
      howItWorks,
    ],
  },
  {
    id: "assistance",
    seo: {
      title: "Flights with Special Assistance from the UK",
      description:
        "Need wheelchair help, travelling with an infant or alone? Tell us your needs and our UK team will look at suitable flights. Free, no-obligation quote.",
    },
    h1: "Flights with special assistance",
    h1Highlight: "from the UK",
    intro: "Wheelchairs, infants and travelling alone.",
    image: "/images/airline-deals/hero-gate.jpg",
    imageAlt: "An aircraft at an airport gate with a control tower behind",
    tips: [
      { icon: "clock", title: "Tell us early", text: "Airlines need notice." },
      { icon: "accessibility", title: "Mobility help", text: "We check with the airline." },
      { icon: "baby", title: "Infants and children", text: "Rules vary by airline." },
      { icon: "user", title: "Travelling alone", text: "Age rules vary." },
    ],
    ctaTitle: "Tell us what you need",
    faqs: [
      { q: "How do I arrange wheelchair help?", a: "Mention it in your enquiry. We check with the airline, which confirms what it can arrange." },
      { q: "Can an infant travel with me?", a: "Airline rules differ. Tell us the age and we confirm what applies." },
      { q: "Can a child travel alone?", a: "Rules depend on the airline and age. Tell us the details." },
      howItWorks,
    ],
  },
];

export const purposeGuideById = (id: string) => purposeGuides.find((g) => g.id === id);

/** Detail page for a travel purpose (same id as `travelPurposes` in src/data/home.ts). */
export const purposePath = (id: string) => `/flights-for/${id}`;
