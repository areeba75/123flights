import { siteConfig } from "@/config/site";
import type { Faq } from "@/components/faq/FaqSection";

/**
 * Copy for the Airline deals page (/flight-deals). Airline and destination data live in
 * src/data/airline-directory.ts. Rules: no invented policies, guarantees or service claims; every
 * answer matches the real process (enquiry → a person checks → quote → nothing booked until you say yes).
 */

export const dealsHero = {
  image: {
    src: "/images/airline-deals/hero-gate.jpg",
    alt: "A passenger jet parked at a jet bridge on a sunlit airport apron, with the control tower behind",
    // Unsplash R2JFJtO9al8 (Nikita Pishchugin, Berlin Brandenburg), free licence. Jet-bridge advert removed.
  },
};

/** "The world is closer than you think": editorial cards. Links go only to routes that exist. */
export const inspiration = [
  {
    title: "Discover Africa",
    text: "Explore connections across West, East and Southern Africa.",
    image: { src: "/images/faqs-savanna.jpg", alt: "An acacia tree on the African savanna at sunset" },
    cta: { label: "Explore destinations", href: "/holidays#destinations" },
  },
  {
    title: "Explore the Middle East",
    text: "Discover journeys through major international hubs.",
    image: { src: "/images/destinations/dubai.jpg", alt: "The Dubai skyline and Burj Khalifa silhouetted at sunset over the water" },
    cta: { label: "Get a Dubai flight quote", href: "/request-a-quote?to=DXB" },
  },
  {
    title: "Travel worldwide",
    text: "Explore routes to Asia, Europe and the Americas.",
    image: { src: "/images/destinations/new-york.jpg", alt: "Lower Manhattan and the Brooklyn Bridge in New York" },
    cta: { label: "Browse flights", href: "/flights" },
  },
];

/** "A better flight starts with the right choice": practical guidance, not promises. */
export const choosingTips = [
  {
    icon: "route",
    title: "Flight connections",
    text: "Direct and connecting routes suit different schedules and budgets. A connection can mean a lower fare or a better time.",
  },
  {
    icon: "luggage",
    title: "Baggage allowances",
    text: "Included baggage depends on the airline, route and fare type. We confirm the allowance with your quote.",
  },
  {
    icon: "seat",
    title: "Cabin options",
    text: "Economy, Premium Economy and Business are available on many routes. Tell us your preference and we'll check.",
  },
  {
    icon: "conditions",
    title: "Fare conditions",
    text: "Changes, refunds and restrictions vary by fare. We explain the conditions before you decide.",
  },
] as const;

export const dealsFaqs: Faq[] = [
  {
    q: "How can I compare airlines for my destination?",
    a: "Use the destination explorer on this page to see airlines worth considering, then send us your route and dates. Our team checks the options available for your trip and sends you a quote to compare.",
  },
  {
    q: "Can 123Flights help me find direct or connecting flights?",
    a: "Yes. Tell us whether you prefer a direct flight or are happy to connect, and we'll look at both where they exist for your route and dates.",
  },
  {
    q: "How do I know how much baggage is included?",
    a: "Baggage depends on the airline, route and fare type. Your quote states the allowance for the fare we offer you, so you can check it before deciding.",
  },
  {
    q: "Can I request a particular airline?",
    a: `Yes. Choose "Get a flight quote" on any airline in the directory and we'll note your preferred airline on the enquiry, or call ${siteConfig.contact.phone}. We'll check that airline first and suggest alternatives if it doesn't suit your dates.`,
  },
  {
    q: "Are the prices on the website guaranteed?",
    a: "No. Fares on this website are starting-from prices per person, and they change often. Our team confirms the current price, availability and fare conditions with you before anything is booked.",
  },
];
