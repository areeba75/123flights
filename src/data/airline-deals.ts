import { siteConfig } from "@/config/site";
import type { Faq } from "@/components/faq/FaqSection";

/**
 * Airline landing pages (/airline-deals/[airline]). One entry per airline; the route, hero and
 * later sections read everything from here, so another airline is a data change, not new code.
 *
 * Rules (CLAUDE.md rule 4): no fares here until real, checked offers exist (fares come only from
 * getLiveOffers()); no "official partner" wording; no sale banners, seat counts or accreditation.
 * Airline names and photos identify the airline only. 123Flights is an independent agency.
 */

export type AirlineDeal = {
  slug: string;
  name: string;
  /**
   * Connection point shown in the route graphics and labels ("via ..."). Worded neutrally: the
   * airline's own site was not found to state "hub/home base", so pages say "connects via".
   */
  hub: { code: string; city: string; airport: string };
  seo: { title: string; description: string };
  hero: {
    eyebrow: string;
    /** Rendered as: {before}<highlight>{highlight}</highlight> */
    headline: { before: string; highlight: string };
    intro: string;
    image: { src: string; alt: string };
    inset?: { src: string; alt: string };
  };
  /**
   * Destinations to ENQUIRE about with this airline (inspiration, not a schedule). A card shows a price
   * only if getLiveOffers() has a fare whose `airline` exactly matches `name` for that airport.
   * `image` is optional: without a verified photo of the place, the card shows a designed tile.
   */
  routes: { code: string; line: string; image?: string; alt?: string }[];
  /**
   * "Your journey" section: three short, enquiry-focused points. Only facts checked on the airline's
   * own website go here (see `journey.sources`); no baggage, timings, transit rules or fare conditions.
   */
  journey: {
    title: string;
    intro: string;
    points: { title: string; text: string }[];
    /** Where the facts were checked (kept for the record). */
    sources: string[];
  };
  /** FAQs: process answers only, no schedules, allowances, prices, policies or guarantees. */
  faqs: Faq[];
  /** Listing card on the Airline deals page (/flight-deals). */
  card: { line: string };
  /** Unsplash photo IDs (free licence), kept for the record. */
  photoCredits: string[];
  /** false = noindex and not in the sitemap (still listed on /flight-deals). Flip when the page is complete and enquiries work. */
  ready: boolean;
};

export const airlineDeals: AirlineDeal[] = [
  {
    slug: "ethiopian-airlines",
    name: "Ethiopian Airlines",
    hub: { code: "ADD", city: "Addis Ababa", airport: "Addis Ababa Bole International" },
    seo: {
      title: "Ethiopian Airlines Flights from the UK",
      description:
        "Explore Ethiopian Airlines flights from the UK to Africa via Addis Ababa. Tell us your route and dates and a real travel agent sends you a free quote.",
    },
    hero: {
      eyebrow: "Airline guide",
      headline: { before: "Explore Africa with ", highlight: "Ethiopian Airlines" },
      intro:
        "Fly from the UK to Addis Ababa and connect onward across Africa. Share your route and dates, and our travel agents will check Ethiopian Airlines options for you.",
      image: {
        src: "/images/airline-deals/ethiopian-airlines/hero.jpg",
        alt: "An Ethiopian Airlines Boeing 787 flying through a clear blue sky",
      },
      inset: {
        src: "/images/airline-deals/ethiopian-airlines/tarmac.jpg",
        alt: "An Ethiopian Airlines aircraft parked on a wet airport apron",
      },
    },
    routes: [
      { code: "ACC", line: "Coastal capital of markets, music and beaches.", image: "/images/destinations/accra.jpg", alt: "Independence Arch in Accra under a blue sky" },
      { code: "NBO", line: "A lively city and the gateway to Kenya's safari parks.", image: "/images/destinations/nairobi.jpg", alt: "Nairobi skyline with the Kenyatta International Convention Centre" },
      { code: "LOS", line: "Energy, food and family in Nigeria's biggest city.", image: "/images/destinations/lagos.jpg", alt: "The Lekki-Ikoyi Link Bridge in Lagos lit up at night" },
      // TODO(photos): no verified free photo of Harare or Entebbe yet; add one here when supplied.
      { code: "HRE", line: "Zimbabwe's leafy capital and a starting point for the country." },
      { code: "EBB", line: "On the shores of Lake Victoria, the way into Uganda." },
      { code: "ABV", line: "Nigeria's calm, green capital city.", image: "/images/destinations/abuja.jpg", alt: "The golden dome of the National Mosque in Abuja" },
    ],
    journey: {
      title: "Connecting your journey through Addis Ababa",
      intro: "Ethiopian Airlines journeys can connect at Addis Ababa, opening up onward flights to cities across Africa.",
      points: [
        {
          title: "Connecting through Addis Ababa",
          text: "Journeys can connect at Addis Ababa Bole International Airport (ADD). We confirm the actual routing for your trip when we quote.",
        },
        {
          title: "Choosing your cabin",
          text: "Tell us whether you'd like Economy or Business Class (Cloud Nine) and we'll check what's available for your dates.",
        },
        {
          title: "Planning your connection",
          text: "Ask your agent about connection times, baggage and any journey preferences before you decide.",
        },
      ],
      sources: [
        "https://www.ethiopianairlines.com/aa/services/on-board-services/cloud-nine-services (\"Ethiopian Business Class - Cloud 9\")",
        "https://corporate.ethiopianairlines.com/ (flights departing Addis Ababa Bole International Airport (ADD)); 'hub/home base' NOT stated on pages checked",
      ],
    },
    faqs: [
      {
        q: "How can I request an Ethiopian Airlines flight quote?",
        a: `Fill in the quote form at the top of this page with your route, dates and travellers, or call our London team on ${siteConfig.contact.phone}. A travel agent checks Ethiopian Airlines and other options for your dates and comes back to you with a quote.`,
      },
      {
        q: "Can I enquire about flights connecting through Addis Ababa?",
        a: "Yes. Tell us where you're flying from and to, and we'll look at options that connect in Addis Ababa where they suit your trip. The routing and connection are confirmed when we quote.",
      },
      {
        q: "Can I request Economy or Cloud Nine Business Class?",
        a: "Yes. Choose your preferred cabin in the form or mention it to your agent. Ethiopian Airlines' own website describes Economy and its Business Class, Cloud Nine; we confirm which cabins are available for your route and dates.",
      },
      {
        q: "How can I check baggage allowance and connection details?",
        a: "Baggage allowances and connection details depend on your fare, cabin and route, so your agent confirms them with your quote. You can also check Ethiopian Airlines' official website.",
      },
      {
        q: "Can I enquire about flights for families or groups?",
        a: `Yes. Add the number of adults and children in the form, or call ${siteConfig.contact.phone} for larger groups, and we'll quote for everyone travelling together.`,
      },
    ],
    card: { line: "Fly from the UK to Addis Ababa and connect onward across Africa." },
    photoCredits: ["FSVsKnd21aA", "e3Pz9upJK5c"],
    ready: false,
  },
];

export const airlineDealBySlug = (slug: string) => airlineDeals.find((a) => a.slug === slug);
export const airlineDealPath = (a: AirlineDeal) => `/airline-deals/${a.slug}`;
