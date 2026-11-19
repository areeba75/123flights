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
