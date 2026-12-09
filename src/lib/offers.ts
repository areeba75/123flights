import { cacheLife } from "next/cache";
import { offers, type Offer, type OfferRecord } from "@/data/offers";
import { isBlocked, reportOfferIssues } from "@/lib/offer-checks";

/**
 * The only place the app reads offers. Swap the body for a Sanity query in Phase 5; callers stay the same.
 *
 * PUBLICATION RULE (5 Dec 2026): components receive `Offer` (src/data/offers.ts), never the stored record.
 * A fare's price, travel window, journey time, baggage, itinerary and fare rules are passed through ONLY when
 * the record is supplier-verified (`isSupplierVerified`), or in a local sample preview (`SAMPLE_FARES=on`,
 * never on Vercel production). Otherwise they are removed and the record is a ROUTE card (`fareShown: false`)
 * that components render with an enquiry CTA. A future expiry date or passing the data checks never counts as
 * verification.
 *
 * Cached for up to an hour (`hours` profile), so expired fares drop out within that window without making
 * every request dynamic (CLAUDE.md rule 1).
 */

/** Local/demo preview of the invented sample prices. Opt-in, server-only, and impossible on Vercel production. */
export const sampleFaresEnabled = () => process.env.SAMPLE_FARES === "on" && process.env.VERCEL_ENV !== "production";

/** Supplier-verified: status "verified" AND complete evidence. Nothing else makes a price publishable. */
export function isSupplierVerified(o: OfferRecord) {
  const p = o.publication;
  if (p?.status !== "verified") return false;
  const e = p.evidence;
  return [e.source, e.reference, e.checkedBy, e.fareBrand].every((v) => typeof v === "string" && v.trim().length > 0) && !Number.isNaN(Date.parse(e.checkedAt));
}

const isExpired = (o: OfferRecord, now: number) => new Date(`${o.expiresAt}T23:59:59Z`).getTime() < now;
const showsFare = (o: OfferRecord) => isSupplierVerified(o) || sampleFaresEnabled();

/** The public view of a record: full fare when publishable, otherwise the route only. */
function toPublic(o: OfferRecord, fareShown: boolean): Offer {
  const { publication, priceGBP, travelFrom, travelTo, durationMins, itinerary, baggageDetail, conditions, taxesIncluded, baggage, ...route } = o;
  const status = publication?.status ?? "unverified";
  if (fareShown) {
    return { ...route, priceGBP, travelFrom, travelTo, durationMins, itinerary, baggageDetail, conditions, taxesIncluded, baggage, fareShown, publication: status };
  }
  return { ...route, priceGBP: null, travelFrom: null, travelTo: null, durationMins: null, baggage: "", fareShown, publication: status };
}

const routeKey = (o: OfferRecord) => `${o.airline}|${o.from}|${o.to}|${o.cabin}|${o.trip}`;

/**
 * Everything the site may list: publishable fares that have not expired (cheapest first), then route cards
 * for unverified records (one per airline + route + cabin + trip, in data order). An unverified record's dates
 * are not real, so its expiry is ignored: the route card stays until real fares replace it. Records failing the
 * data checks (src/lib/offer-checks.ts) are never listed.
 */
export async function getLiveOffers(): Promise<Offer[]> {
  "use cache";
  cacheLife("hours");
  const now = Date.now();
  reportOfferIssues(offers, now);
  const valid = offers.filter((o) => !isBlocked(o, now));
  const fares = valid.filter((o) => showsFare(o) && !isExpired(o, now)).sort((a, b) => a.priceGBP - b.priceGBP);
  const seen = new Set(fares.map(routeKey));
  const routeCards: OfferRecord[] = [];
  for (const o of valid) {
    if (showsFare(o) || seen.has(routeKey(o))) continue;
    seen.add(routeKey(o));
    routeCards.push(o);
  }
  return [...fares.map((o) => toPublic(o, true)), ...routeCards.map((o) => toPublic(o, false))];
}

/** Sort helper: priced fares by price, unpriced route cards after them (keeping their order). */
export const byPrice = (a: Offer, b: Offer) => (a.priceGBP ?? Infinity) - (b.priceGBP ?? Infinity) || 0;

/** Cheapest economy offer per destination: a priced fare when one exists, else the first route card. */
export function cheapestByDestination(list: Offer[]) {
  const map = new Map<string, Offer>();
  for (const o of list) {
    if (o.cabin !== "economy") continue;
    const current = map.get(o.to);
    if (!current || (o.priceGBP ?? Infinity) < (current.priceGBP ?? Infinity)) map.set(o.to, o);
  }
  return map;
}

/**
 * What the flight details page may say about a record:
 * - "live": publishable fare, not expired;
 * - "expired": a publishable (verified) fare whose expiry has passed: it really was offered;
 * - "unverified": no supplier evidence (sample data included). Route page with "on request" details. Never
 *   described as available, expired or withdrawn;
 * - "withdrawn": fails the data checks (e.g. a cabin the airline does not sell). Not rendered as a fare.
 */
export type OfferStatus = "live" | "expired" | "unverified" | "withdrawn";

export async function getOfferById(id: string): Promise<{ offer: Offer; status: OfferStatus } | null> {
  "use cache";
  cacheLife("hours");
  const record = offers.find((o) => o.id === id);
  if (!record) return null;
  const now = Date.now();
  if (isBlocked(record, now)) return { offer: toPublic(record, false), status: "withdrawn" };
  if (!showsFare(record)) return { offer: toPublic(record, false), status: "unverified" };
  return { offer: toPublic(record, true), status: isExpired(record, now) ? "expired" : "live" };
}

/** Every offer id, for prerendering flight details pages. */
export async function getAllOfferIds(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  return offers.map((o) => o.id);
}
