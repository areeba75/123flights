import { cacheLife } from "next/cache";
import { offers, type Offer } from "@/data/offers";

/**
 * The only place the app reads offers. Swap the body for a Sanity query in Phase 5;
 * callers stay the same.
 *
 * Cached for up to an hour (`hours` profile), so expired offers drop out within that window
 * without making every request dynamic (CLAUDE.md rule 1).
 */
export async function getLiveOffers(): Promise<Offer[]> {
  "use cache";
  cacheLife("hours");
  const now = Date.now();
  return offers
    .filter((o) => new Date(`${o.expiresAt}T23:59:59Z`).getTime() >= now)
    .sort((a, b) => a.priceGBP - b.priceGBP);
}

/** Cheapest live offer per destination (economy, any UK airport) — for "from £X" links. */
export function cheapestByDestination(list: Offer[]) {
  const map = new Map<string, Offer>();
  for (const o of list) {
    if (o.cabin !== "economy") continue;
    const current = map.get(o.to);
    if (!current || o.priceGBP < current.priceGBP) map.set(o.to, o);
  }
  return map;
}

const isLive = (o: Offer) => new Date(`${o.expiresAt}T23:59:59Z`).getTime() >= Date.now();

/**
 * One offer by id, for the flight details page. Returns expired offers too (flagged `live: false`)
 * so the page can say "no longer available" instead of a bare 404. Unknown id → null.
 */
export async function getOfferById(id: string): Promise<{ offer: Offer; live: boolean } | null> {
  "use cache";
  cacheLife("hours");
  const offer = offers.find((o) => o.id === id);
  return offer ? { offer, live: isLive(offer) } : null;
}

/** Every offer id (live and expired), for prerendering flight details pages. */
export async function getAllOfferIds(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  return offers.map((o) => o.id);
}
