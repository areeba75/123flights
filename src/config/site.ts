/**
 * Site-wide constants. Values marked PLACEHOLDER are open decisions (see CLAUDE.md
 * "Open") — do not replace them with invented details.
 */

export const siteConfig = {
  name: "123Flights",
  tagline: "Travel Made Easy.",
  description:
    "Cheap flights from the UK to Africa and worldwide. Tell us your trip and a real travel agent sends your best fare within hours. Free, no-obligation quotes.",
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
  /**
   * Accreditation badges shown in the footer. Only entries confirmed by the lead/client (CLAUDE.md rule 4):
   * showing an ATOL logo without a valid ATOL licence is an offence under UK law, and the IATA logo may only
   * be used by accredited agents. Add an entry only with the real licence number / agent code and the
   * official artwork supplied by the scheme (save it in public/images/accreditation/).
   * Example: { name: "ATOL", label: "ATOL protected", number: "ATOL 12345", logo: { src: "/images/accreditation/atol.png", width: 120, height: 120 } }
   */
  // Supplied by the client on 23 Nov 2026 (artwork in public/images/). ATOL number taken from the supplied ATOL artwork.
  // TODO(lead): add the IATA agency code as `number` once supplied.
  accreditations: [
    { name: "ATOL", label: "ATOL Protected", number: "ATOL 74904", logo: { src: "/images/ATOL.jpeg", width: 500, height: 500 }, href: "https://www.caa.co.uk/atol-protection/check-an-atol/" },
    { name: "IATA", label: "IATA Accredited Agent", logo: { src: "/images/IATA.jpeg", width: 500, height: 500 } },
  ] as { name: string; label: string; number?: string; logo: { src: string; width: number; height: number }; href?: string }[],
  // PLACEHOLDER: real profile URLs not yet supplied.
  social: [] as { label: string; href: string }[],
} as const;

export type NavItem = { label: string; href: string };

// Only link to routes that exist (crawl-checked). Built: "/", "/flights", "/flights/results", "/flight-deals",
// "/airline-deals/[slug]" (airline guides, src/data/airline-guides), "/contact", "/request-a-quote", "/thank-you", "/privacy-policy" (draft, noindex), "/destinations",
// "/destinations/[slug]" (country pages; noindex until contentReady, see src/data/countries.ts),
// "/holidays" (DEV/REVIEW ONLY: noindex, not in the sitemap, holiday enquiries not connected yet;
// do not deploy until submitHolidayEnquiry() in src/lib/holiday-enquiry.ts is live).
// TODO(routes): add "/about-us", "/cookie-policy", "/terms" here once those pages are built (Phase 6).
export const mainNav: NavItem[] = [
  { label: "Flights", href: "/flights" },
  { label: "Airlines", href: "/flight-deals" },
  { label: "Holidays", href: "/holidays" },
  { label: "Destinations", href: "/destinations" },
  { label: "FAQs", href: "/#faqs" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Explore",
    items: [
      { label: "Flights", href: "/flights" },
      { label: "Airlines", href: "/flight-deals" },
      { label: "Holidays", href: "/holidays" },
      { label: "Destinations", href: "/destinations" },
    ],
  },
  {
    title: "Help & Support",
    items: [
      { label: "Get a flight quote", href: "/request-a-quote" },
      { label: "FAQs", href: "/#faqs" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy policy", href: "/privacy-policy" },
      // TODO(Phase 6): Cookie policy, Terms
    ],
  },
];

export const routes = {
  quote: "/request-a-quote",
  thankYou: "/thank-you",
  flights: "/flights",
  results: "/flights/results",
  deals: "/flight-deals",
  contact: "/contact",
  privacy: "/privacy-policy",
} as const;
