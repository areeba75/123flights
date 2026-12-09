import { airlineCabins } from "@/data/airline-cabins";
import { airlineGuides } from "@/data/airline-guides";
import type { OfferRecord as Offer } from "@/data/offers";
import { airportByCode } from "@/lib/search";

/**
 * Data checks for every fare (5 Dec 2026 offer audit). Runs on the server wherever offers are read
 * (src/lib/offers.ts), so a fare with a known data problem is never shown, whatever its source (sample
 * file today, Sanity later).
 *
 * - "block": the fare is wrong or flagged. It is left out of every list, card, menu and promo, and its detail
 *   URL keeps working but shows "no longer available" (same as an expired fare). Route URLs never break.
 * - "warn": needs a human check, but is not provably wrong. Reported in the build log only.
 *
 * Checks use verified project data only: airports (src/data/airports.ts), airline cabins
 * (src/data/airline-cabins.ts) and the airline guides' verified routes (src/data/airline-guides).
 */
export type OfferIssue = { level: "block" | "warn"; message: string };

/** A fare not re-checked for this long is reported as stale (warning; make it blocking once real fares flow). */
export const FARE_STALE_AFTER_DAYS = 30;

const isoDay = /^\d{4}-\d{2}-\d{2}$/;
const validDate = (d: string) => isoDay.test(d) && !Number.isNaN(Date.parse(`${d}T00:00:00Z`));

export function offerIssues(o: Offer, now = Date.now()): OfferIssue[] {
  const issues: OfferIssue[] = [];
  const block = (message: string) => issues.push({ level: "block", message });
  const warn = (message: string) => issues.push({ level: "warn", message });

  if (o.review?.status === "flagged") block(`flagged for review: ${o.review.reason}`);

  // Airports
  for (const [field, code] of [["from", o.from], ["to", o.to], ["via", o.via]] as const) {
    if (code && !airportByCode(code)) block(`unknown airport code in ${field}: ${code}`);
  }
  if (o.from === o.to) block("departure and arrival airports are the same");

  // Direct / connecting
  if (o.stops === 0 && o.via) block("marked direct but has a connection airport");
  if (o.stops > 0 && !o.via) block("marked connecting but has no connection airport");
  if (o.via && (o.via === o.from || o.via === o.to)) block("connection airport equals an endpoint");

  // Route against the airline's verified routes
  const guide = airlineGuides.find((g) => g.name === o.airline);
  const route = guide?.routes.find((r) => r.from === o.from && r.to === o.to);
  if (route?.kind === "direct" && o.stops > 0) block(`${o.airline} flies ${o.from}-${o.to} nonstop, but the fare says ${o.stops} stop(s)`);
  if (route?.kind === "connecting" && o.stops === 0) block(`${o.airline} has no nonstop ${o.from}-${o.to}; the fare says direct`);
  if (route?.kind === "connecting" && route.via && o.via && route.via !== o.via) block(`${o.airline} connects via ${route.via}, not ${o.via}`);
  if (!route) warn(`route ${o.from}-${o.to} is not in a verified ${o.airline} route list`);

  // Cabin
  const cabins = airlineCabins[o.airline];
  if (cabins && !cabins.includes(o.cabin)) block(`${o.airline} does not sell ${o.cabin}`);
  if (!cabins) warn(`${o.airline} cabin classes not verified`);

  // Dates
  if (!validDate(o.travelFrom) || !validDate(o.travelTo)) block("invalid travel dates");
  else if (o.travelFrom > o.travelTo) block("travel window ends before it starts");
  if (!validDate(o.expiresAt)) block("invalid expiry date");
  else if (validDate(o.travelTo) && o.expiresAt > o.travelTo) warn("expires after the travel window ends");
  if (!validDate(o.lastChecked)) block("invalid last-checked date");
  else if (now - Date.parse(`${o.lastChecked}T00:00:00Z`) > FARE_STALE_AFTER_DAYS * 864e5) warn(`not re-checked for over ${FARE_STALE_AFTER_DAYS} days`);

  // Price and journey
  if (!Number.isInteger(o.priceGBP) || o.priceGBP <= 0) block("price must be a positive whole number of pounds");
  if (!(o.durationMins > 0)) block("missing journey time");
  if (!o.baggage && !o.baggageDetail?.checked) warn("baggage allowance on request (not listed on the fare)");

  return issues;
}

export const isBlocked = (o: Offer, now = Date.now()) => offerIssues(o, now).some((i) => i.level === "block");

let reported = false;
/**
 * Logs hidden fares once per server process (build log / server log; each build worker prints its own copy).
 * Set OFFER_CHECKS_VERBOSE=1 to list the warnings too, e.g. before a content review. No personal data.
 */
export function reportOfferIssues(list: Offer[], now = Date.now()) {
  if (reported) return;
  reported = true;
  const verbose = process.env.OFFER_CHECKS_VERBOSE === "1";
  for (const o of list) {
    const issues = offerIssues(o, now);
    const blocked = issues.some((i) => i.level === "block");
    if (!issues.length || (!blocked && !verbose)) continue;
    console.warn(`[offers] ${o.id}${blocked ? " HIDDEN" : ""}: ${issues.map((i) => `${i.level}: ${i.message}`).join("; ")}`);
  }
}
