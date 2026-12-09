import { offers, type OfferRecord } from "@/data/offers";
import { airportByCode } from "@/lib/search";

/**
 * Readable, keyword-led URLs for flight-detail pages (SEO, 7 Dec 2026):
 *   /flights/lhr-acc-01  →  /flights/london-heathrow-to-accra-british-airways
 * Economy + return are the defaults and are left out; other cabins / one-way are added ("-business", "-one-way").
 * Built only from the offer's own route data (places, airline, cabin, trip): no prices or dates, so a slug never
 * goes stale. Slugs are unique: when two offers would share one (same route, airline, cabin and trip), the later one in
 * data order gets a short suffix from its id (e.g. "-xmas"). Old id URLs 308-redirect to the slug (src/proxy.ts), and
 * /request-a-quote?offer= accepts either. Pure module (no caching APIs), so Proxy can import it.
 */
const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** "London Heathrow" for London airports (several in one city), otherwise the city ("Accra", "Manchester"). */
function place(code: string) {
  const a = airportByCode(code);
  if (!a) return code;
  return a.city === "London" && a.name !== a.city ? `${a.city} ${a.name}` : a.city;
}

const baseSlug = (o: OfferRecord) =>
  slugify(`${place(o.from)} to ${place(o.to)} ${o.airline} ${o.cabin === "economy" ? "" : o.cabin} ${o.trip === "one-way" ? "one-way" : ""}`);

const slugById = new Map<string, string>();
const idBySlug = new Map<string, string>();
for (const o of offers) {
  let slug = baseSlug(o);
  if (idBySlug.has(slug)) slug = `${slug}-${slugify(o.id.split("-").slice(2).join("-") || o.id)}`;
  while (idBySlug.has(slug)) slug = `${slug}-${slugify(o.id)}`;
  slugById.set(o.id, slug);
  idBySlug.set(slug, o.id);
}

/** The readable slug for an offer id (falls back to the id for unknown ids). */
export const offerSlug = (id: string) => slugById.get(id) ?? id;

/** Offer id for a slug, or undefined. */
export const offerIdFromSlug = (slug: string) => idBySlug.get(slug);

/** Every offer slug (prerendering, Proxy). */
export const allOfferSlugs = () => [...idBySlug.keys()];

/** Canonical path of an offer's detail page. */
export const offerPath = (o: { id: string }) => `/flights/${offerSlug(o.id)}`;
