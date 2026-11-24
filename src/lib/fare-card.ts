import { airlineLogos, type AirlineLogo } from "@/data/airlines";
import type { Offer } from "@/data/offers";
import { cabinLabel, formatDate, formatGBP, formatMonth, stopsLabel, tripLabel } from "@/lib/format";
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
  travel: string; // "Jan – Mar 2027"
  price: string; // "£548"
  checked: string; // "17 Nov 2026"
};

export function toFareCard(o: Offer): FareCardData {
  const via = o.via ? (airportByCode(o.via)?.city ?? o.via) : undefined;
  const start = formatMonth(o.travelFrom);
  const end = formatMonth(o.travelTo);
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
    travel: start === end ? start : start.slice(-4) === end.slice(-4) ? `${start.slice(0, -5)} – ${end}` : `${start} – ${end}`,
    price: formatGBP(o.priceGBP),
    checked: formatDate(o.lastChecked),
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
