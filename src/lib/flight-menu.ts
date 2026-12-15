import { regionOf, regions, type Region } from "@/data/airports";
import type { Offer } from "@/data/offers";
import { formatGBP } from "@/lib/format";
import { getLiveOffers } from "@/lib/offers";
import { airportByCode } from "@/lib/search";
import { offerQuoteHref } from "@/lib/fare-card";
import { offerPath } from "@/lib/offer-slug";
import { countryForAirport, countryPath } from "@/data/countries";
import { destinationCityPhoto } from "@/lib/destinations";

/** Destination photos (public/images/destinations, Unsplash licence). Others (Lahore, Mumbai…) come from `destinationCityPhoto`; none → branded placeholder. */
const destinationImages: Record<string, string> = {
  LOS: "/images/destinations/lagos.jpg",
  ACC: "/images/destinations/accra.jpg",
  NBO: "/images/destinations/nairobi.jpg",
  JNB: "/images/destinations/johannesburg.jpg",
  ABV: "/images/destinations/abuja.jpg",
  CPT: "/images/destinations/cape-town.jpg",
  DXB: "/images/destinations/dubai.jpg",
  ISB: "/images/destinations/islamabad.jpg",
  DEL: "/images/destinations/delhi.jpg",
  JFK: "/images/destinations/new-york.jpg",
  BKK: "/images/destinations/bangkok.jpg",
  YYZ: "/images/destinations/toronto.jpg", // client-supplied, 25 Nov 2026
};

export type FlightMenuItem = {
  /** Offer id: the item links to /flights/[id]. */
  id: string;
  code: string;
  city: string;
  country: string;
  region: Region;
  route: string; // "LHR → LOS"
  airline: string;
  /** "£548"; null = no supplier-verified fare (the item shows "Get a quote"). */
  price: string | null;
  priceGBP: number | null;
  /** The FLIGHT country page (/flights-to/<slug>, 8 Dec 2026) when one exists; else the fare page or the quote form. */
  href: string;
  stops: number;
  featured: boolean;
  image?: string;
};
export type FlightMenuGroup = { region: Region; items: FlightMenuItem[] };

/**
 * Data for the "Flights" menu in the header: for each region, each destination's cheapest LIVE fare
 * (economy preferred). Built from getLiveOffers(), so the menu can never link to an expired fare,
 * and it updates when fares change. Serialisable, so it can be passed to client components.
 */
export async function getFlightMenu(): Promise<FlightMenuGroup[]> {
  const offers = await getLiveOffers(); // cheapest first
  const best = new Map<string, Offer>();
  for (const o of offers) {
    const current = best.get(o.to);
    // Prefer economy; otherwise keep the first (cheapest) fare seen for this destination.
    if (!current || (current.cabin !== "economy" && o.cabin === "economy")) best.set(o.to, o);
  }
  // A destination is "featured" if any of its live fares is.
  const featured = new Set(offers.filter((o) => o.featured).map((o) => o.to));

  return regions
    .map((region) => ({
      region,
      items: [...best.values()]
        .filter((o) => regionOf(airportByCode(o.to)) === region)
        .map((o): FlightMenuItem => {
          const to = airportByCode(o.to);
          return {
            id: o.id,
            code: o.to,
            city: to?.city ?? o.to,
            country: to?.country ?? "",
            region,
            route: `${o.from} → ${o.to}`,
            airline: o.airline,
            price: o.fareShown && o.priceGBP != null ? formatGBP(o.priceGBP) : null,
            priceGBP: o.fareShown ? o.priceGBP : null,
            href: (() => {
              const country = countryForAirport(o.to);
              return country ? countryPath(country) : o.fareShown ? offerPath(o) : offerQuoteHref(o);
            })(),
            stops: o.stops,
            featured: featured.has(o.to),
            image: destinationImages[o.to] ?? destinationCityPhoto(o.to)?.src,
          };
        })
        .sort((a, b) => a.city.localeCompare(b.city)),
    }))
    .filter((g) => g.items.length > 0);
}
