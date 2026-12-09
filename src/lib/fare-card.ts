import { routes } from "@/config/site";
import { offerSlug } from "@/lib/offer-slug";
import { airlineLogos, type AirlineLogo } from "@/data/airlines";
import type { Offer } from "@/data/offers";
import { cabinLabel, formatGBP, formatMonth, stopsLabel, tripLabel } from "@/lib/format";
import { airportByCode } from "@/lib/search";

/** Pre-formatted, serialisable fare for the compact fare cards (formatting happens on the server). */
export type FareCardData = {
  id: string;
  fromCity: string;
  toCity: string;
  fromCode: string;
  toCode: string;
  airline: string;
  /** Airline logo when we have a file for it (src/data/airlines.ts); the card falls back to the name. */
  logo?: AirlineLogo;
  stops: string; // "Direct" / "1 stop via Istanbul"
  trip: string; // "Return" / "One way"
  cabin: string; // "Economy"
  /** "Jan – Mar 2027"; null when the fare is not publishable (route card). */
  travel: string | null;
  /** "£548"; null = no verified fare: the card shows an enquiry CTA instead of a price. */
  price: string | null;
  /** Prefilled quote form for this route (used when there is no publishable price). */
  quoteHref: string;
};

/** Quote form prefilled from an offer's route (from, to, cabin, trip). Works for priced and unpriced offers. */
/** Readable quote URL for an offer's route, e.g. /request-a-quote/london-heathrow-to-dubai-emirates. */
export const offerQuoteHref = (o: Pick<Offer, "id">) => `${routes.quote}/${offerSlug(o.id)}`;

export function toFareCard(o: Offer): FareCardData {
  const via = o.via ? (airportByCode(o.via)?.city ?? o.via) : undefined;
  const start = o.travelFrom ? formatMonth(o.travelFrom) : "";
  const end = o.travelTo ? formatMonth(o.travelTo) : "";
  return {
    id: o.id,
    fromCity: airportByCode(o.from)?.city ?? o.from,
    toCity: airportByCode(o.to)?.city ?? o.to,
    fromCode: o.from,
    toCode: o.to,
    airline: o.airline,
    logo: airlineLogos[o.airline],
    stops: stopsLabel(o.stops, via),
    trip: tripLabel[o.trip],
    cabin: cabinLabel[o.cabin],
    // "Jan – Mar 2027" within one year, "Nov 2026 – Feb 2027" across years.
    travel: !start || !end ? null : start === end ? start : start.slice(-4) === end.slice(-4) ? `${start.slice(0, -5)} – ${end}` : `${start} – ${end}`,
    price: o.fareShown && o.priceGBP != null ? formatGBP(o.priceGBP) : null,
    quoteHref: offerQuoteHref(o),
  };
}

/** Featured fares first, then the others, one per route (economy only), up to `max`. */
export function pickFares(offers: Offer[], max: number) {
  const seen = new Set<string>();
  const out: Offer[] = [];
  for (const o of [...offers.filter((x) => x.featured), ...offers]) {
    const key = `${o.from}-${o.to}`;
    if (seen.has(key) || o.cabin !== "economy") continue;
    seen.add(key);
    out.push(o);
    if (out.length === max) break;
  }
  return out;
}
