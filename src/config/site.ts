/**
 * Site-wide constants. Values marked PLACEHOLDER are open decisions (see CLAUDE.md
 * "Open") — do not replace them with invented details.
 */

export const siteConfig = {
  name: "123Flights",
  tagline: "Travel Made Easy.",
  description:
    "Find indicative fares on flights from UK airports to Africa — Lagos, Accra, Nairobi, Johannesburg and more. Send an enquiry and a real travel agent checks and quotes your fare.",
  // TODO: set NEXT_PUBLIC_SITE_URL to the production domain once confirmed.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_GB",
  // Confirmed by the lead 18 Nov 2026. Postal address still PLACEHOLDER (null = hidden).
  contact: {
    phone: "020 7112 9093",
    phoneIntl: "+442071129093", // for tel: links and structured data
    phoneLabel: "Call our London team",
    email: "sales@123flights.co.uk",
    emailLabel: "Email us anytime",
    quoteLabel: "Get a free quote",
    quoteNote: "Fares sent within hours",
    address: null as string | null,
  },
  // PLACEHOLDER: real profile URLs not yet supplied.
  social: [] as { label: string; href: string }[],
} as const;

export type NavItem = { label: string; href: string };

// TODO(routes): none of these pages exist yet apart from "/". Build order: see CLAUDE.md.
export const mainNav: NavItem[] = [
  { label: "Flights", href: "/flights" }, // TODO: Phase 4
  { label: "Flight deals", href: "/flight-deals" }, // TODO: Phase 4
  { label: "Destinations", href: "/#destinations" },
  { label: "FAQs", href: "/#faqs" },
  { label: "Contact", href: "/contact" }, // TODO: Phase 3
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Explore",
    items: [
      { label: "Flights", href: "/flights" }, // TODO: Phase 4
      { label: "Flight deals", href: "/flight-deals" }, // TODO: Phase 4
      { label: "Destinations", href: "/#destinations" },
      { label: "About us", href: "/about-us" }, // TODO: Phase 6
    ],
  },
  {
    title: "Help",
    items: [
      { label: "Get a flight quote", href: "/request-a-quote" }, // TODO: Phase 3
      { label: "FAQs", href: "/#faqs" },
      { label: "Contact", href: "/contact" }, // TODO: Phase 3
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy policy", href: "/privacy-policy" }, // TODO: Phase 6
      { label: "Cookie policy", href: "/cookie-policy" }, // TODO: Phase 6
      { label: "Terms", href: "/terms" }, // TODO: Phase 6
    ],
  },
];

export const routes = {
  quote: "/request-a-quote", // TODO: Phase 3
  results: "/flights/results", // TODO: Phase 4
} as const;
