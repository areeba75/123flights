import { activeHeroBanners, type HeroBanner, type HeroPromo } from "@/data/home";
import { toFareCard, type FareCardData } from "@/lib/fare-card";
import type { Offer } from "@/data/offers";
import { getLiveOffers } from "@/lib/offers";

/** What one promo-card item renders: a real live fare, or the offer's no-price destination fallback. */
export type HeroPromoView =
  | { kind: "fare"; label: string; cta: string; fare: FareCardData }
  | { kind: "quote"; label: string; title: string; subtitle: string; icon: NonNullable<HeroPromo["fallback"]["icon"]>; cta: { label: string; href: string } };

export type HeroBannerWithPromo = Omit<HeroBanner, "featuredOffers"> & { promos: HeroPromoView[] };

function resolve(p: HeroPromo, offers: Offer[]): HeroPromoView {
  const r = p.route;
  // Cheapest LIVE economy fare on the route (getLiveOffers: cached, cheapest first, expired fares removed).
  // Supplier-verified fares only (fareShown): a route card never becomes a priced promo (5 Dec 2026 rule).
  const offer = r && offers.find((o) => o.fareShown && o.priceGBP != null && o.to === r.to && (!r.from || o.from === r.from) && o.cabin === "economy");
  if (offer) return { kind: "fare", label: p.label, cta: p.cta, fare: toFareCard(offer) };
  const { icon = "globe", ...rest } = p.fallback;
  // No verified fare: a "Featured fare / deal" label would promise a price that isn't shown.
  const label = /\b(fare|deal)\b/i.test(p.label) ? "Popular route" : p.label;
  return { kind: "quote", label, icon, ...rest };
}

/**
 * Each active banner with its featured offers resolved on the server. A price is shown ONLY when a live fare
 * exists for the offer's route; otherwise the offer becomes its fallback (no price, enquiry CTA). Never a typed
 * or unchecked price.
 */
export async function heroBannersWithPromos(): Promise<HeroBannerWithPromo[]> {
  const offers = await getLiveOffers();
  return activeHeroBanners().map(({ featuredOffers, ...b }) => ({ ...b, promos: featuredOffers.map((p) => resolve(p, offers)) }));
}
