import type { Cabin } from "@/data/offers";

/**
 * Cabin classes each airline actually sells, used to reject fares for a cabin the airline does not have
 * (src/lib/offer-checks.ts). Taken from the airline guides (src/data/airline-guides/*, facts from the airlines'
 * own websites, `lastVerified` 23 Nov 2026) unless noted. Airlines missing here are not cabin-checked: the
 * check reports them as "cabin not verified" instead of guessing.
 *
 * Qatar Airways: no premium economy. Re-checked 5 Dec 2026: in Oct 2026 the airline said it is only
 * "considering" one, with no launch date (executivetraveller.com, paddleyourownkanoo.com). Update this list
 * only from the airline's own announcement or booking site.
 */
export const airlineCabins: Record<string, readonly Cabin[]> = {
  "British Airways": ["economy", "premium-economy", "business", "first"], // World Traveller, World Traveller Plus, Club, First
  "Virgin Atlantic": ["economy", "premium-economy", "business"], // Economy, Premium, Upper Class
  "Kenya Airways": ["economy", "business"],
  "Qatar Airways": ["economy", "business", "first"], // First on the A380 only
  Emirates: ["economy", "premium-economy", "business", "first"],
  "Turkish Airlines": ["economy", "business"],
  "Thai Airways": ["economy", "business"], // Economy, Royal Silk
};
