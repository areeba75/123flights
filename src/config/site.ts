/**
 * Site-wide constants. Values marked PLACEHOLDER are open decisions (see CLAUDE.md
 * "Open") — do not replace them with invented details.
 */

/**
 * Deployed production origin, used until a custom primary domain is confirmed (CLAUDE.md "Open").
 * When the domain is live, set NEXT_PUBLIC_SITE_URL in Vercel (Production + Preview) and update this.
 */
export const PRODUCTION_ORIGIN = "https://123flights.vercel.app";

/**
 * The canonical site origin (no trailing slash), read by metadataBase, canonicals, Open Graph, JSON-LD,
 * sitemap.xml and robots.txt. Order: NEXT_PUBLIC_SITE_URL → PRODUCTION_ORIGIN in production builds →
 * http://localhost:3000 in `next dev` only. A production build never emits a localhost origin: a
 * localhost / malformed NEXT_PUBLIC_SITE_URL is ignored there. Preview deployments also canonicalise to the
 * production origin (Vercel serves previews with X-Robots-Tag: noindex), so there is one canonical per page.
 */
function resolveSiteUrl(): string {
  const isProd = process.env.NODE_ENV === "production";
  const fallback = isProd ? PRODUCTION_ORIGIN : "http://localhost:3000";
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return fallback;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    const local = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i.test(url.hostname);
    if (isProd && (local || url.protocol !== "https:")) return fallback;
    return url.origin;
  } catch {
    return fallback;
  }
}

/**
 * Accreditation artwork SUPPLIED by the client (23 Nov 2026, artwork in public/images/; the ATOL number was read
 * from the artwork). Not yet confirmed against the business: 123Flights may be the licence holder OR an
 * authorised agent of another ATOL holder, and the IATA code is not supplied (5 Dec 2026 compliance review).
 * Rules:
 * - Nothing here renders unless `confirmed: true` (siteConfig.accreditations filters on it). Set it only after
 *   the owner confirms, in writing, the exact relationship and the entity it belongs to
 *   (docs/legal-approval-checklist.md, section 2). Showing an ATOL logo without that authority is an offence
 *   under UK law, and the IATA logo may only be used by accredited agents.
 * - When confirming, set `label` to the confirmed relationship (e.g. licence holder, or agent for a named ATOL
 *   holder, with that holder's number) and never imply that every booking is protected.
 * - Never add other schemes (e.g. ABTA) without membership details and official artwork.
 */
// 16 Dec 2026: the lead confirmed ATOL (74904) and IATA for display. Labels stay neutral ("ATOL", "IATA"): never imply
// every booking is protected. IATA agency code still to come.
const accreditationRecords: {
  name: string;
  label: string;
  number?: string;
  logo: { src: string; width: number; height: number };
  href?: string;
  confirmed: boolean;
}[] = [
  { name: "ATOL", label: "ATOL", number: "ATOL 74904", logo: { src: "/atollogo.jpeg", width: 500, height: 500 }, href: "https://www.caa.co.uk/atol-protection/check-an-atol/search-atol-holders/", confirmed: true },
  // TODO(lead): add the IATA agency code as `number` once supplied.
  { name: "IATA", label: "IATA", logo: { src: "/IATAlogo.jpeg", width: 500, height: 500 }, href: "https://store.iata.org/ieccacfree", confirmed: true },
];

export const siteConfig = {
  name: "123Flights",
  tagline: "Travel Made Easy.",
  description:
    "Cheap flights from the UK to Africa and worldwide. Tell us your trip and a real travel agent sends you fares for your dates. Free, no-obligation quotes.",
  // Canonical origin: see resolveSiteUrl() above. TODO: switch to the custom domain once confirmed.
  url: resolveSiteUrl(),
  locale: "en_GB",
  // Confirmed by the lead 18 Nov 2026. Postal address still PLACEHOLDER (null = hidden).
  contact: {
    phone: "0207 112 9093",
    phoneIntl: "+442071129093", // for tel: links and structured data
    phoneLabel: "Call our London team",
    email: "sales@123flights.co.uk",
    emailLabel: "Email us anytime",
    quoteLabel: "Get a free quote",
    quoteNote: "Free, no-obligation quote",
    address: null as string | null,
  },
  /**
   * Accreditations that may be DISPLAYED (top bar, trust strip, footer cards and the footer ATOL statement): only
   * records the owner has confirmed (see accreditationRecords).
   */
  accreditations: accreditationRecords.filter((a) => a.confirmed),
  /**
   * Launch blocker: the privacy notice is an incomplete DRAFT (placeholders, unapproved wording). Set true only
   * when the owner has approved the final notice; then remove its placeholders, index it and add it to the sitemap.
   */
  privacyPolicyApproved: false,
  // PLACEHOLDER: real profile URLs not yet supplied.
  social: [] as { label: string; href: string }[],
} as const;

export type NavItem = { label: string; href: string };

// Only link to routes that exist (crawl-checked). Built: "/", "/flights", "/flights/results", "/flight-deals",
// "/airline-deals/[slug]" (airline guides, src/data/airline-guides), "/contact", "/request-a-quote", "/thank-you", "/privacy-policy" (draft, noindex),
// "/holidays" (Holidays & Destinations; holiday form emails the team via /api/holiday-enquiry; "/destinations" 308s here, next.config.ts),
// "/flights-to/[slug]" (flight country pages; noindex until contentReady, see src/data/countries.ts) and
// "/holidays/[slug]" (holiday country pages, src/data/holiday-country-guides.ts).
// TODO(routes): add "/about-us", "/cookie-policy", "/terms" here once those pages are built (Phase 6).
export const mainNav: NavItem[] = [
  { label: "Flights", href: "/flights" },
  { label: "Airlines", href: "/flight-deals" },
  { label: "Holidays & Destinations", href: "/holidays" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Explore",
    items: [
      { label: "Flights", href: "/flights" },
      { label: "Airlines", href: "/flight-deals" },
      { label: "Holidays & Destinations", href: "/holidays" },
      { label: "Blog", href: "/blog" },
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
      { label: "Image credits", href: "/image-credits" },
      // TODO(Phase 6): Cookie policy, Terms
    ],
  },
];

export const routes = {
  blog: "/blog",
  quote: "/request-a-quote",
  thankYou: "/thank-you",
  flights: "/flights",
  results: "/flights/results",
  deals: "/flight-deals",
  contact: "/contact",
  privacy: "/privacy-policy",
} as const;
