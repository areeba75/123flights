import type { Offer } from "@/data/offers";
import { countries, countryForAirport, countryRegion, type Country } from "@/data/countries";
import type { Region } from "@/data/airports";
import { regions } from "@/data/airports";
import { getLiveOffers } from "@/lib/offers";

/** Live fares to any airport in the country, cheapest first (getLiveOffers is already sorted). */
export async function getCountryFares(c: Country): Promise<Offer[]> {
  return (await getLiveOffers()).filter((o) => c.airports.includes(o.to));
}

/** Lowest live "from" fare for the country, economy preferred. */
export function fromFare(fares: Offer[]): Offer | undefined {
  return fares.find((o) => o.cabin === "economy") ?? fares[0];
}

/** Countries grouped by region in the site's region order, Africa first. */
export function countriesByRegion(): { region: Region; items: Country[] }[] {
  return regions
    .map((region) => ({ region, items: countries.filter((c) => countryRegion(c) === region) }))
    .filter((g) => g.items.length > 0);
}

/** City photos in public/images/destinations (Unsplash licence), keyed by airport code. */
const cityImages: Record<string, string> = {
  LOS: "/images/destinations/lagos.jpg",
  ABV: "/images/destinations/abuja.jpg",
  ACC: "/images/destinations/accra.jpg",
  NBO: "/images/destinations/nairobi.jpg",
  JNB: "/images/destinations/johannesburg.jpg",
  CPT: "/images/destinations/cape-town.jpg",
  DXB: "/images/destinations/dubai.jpg",
  ISB: "/images/destinations/islamabad.jpg",
  DEL: "/images/destinations/delhi.jpg",
  JFK: "/images/destinations/new-york.jpg",
  BKK: "/images/destinations/bangkok.jpg",
  YYZ: "/images/destinations/toronto.jpg", // client-supplied, 25 Nov 2026
};

/** Best photo for a destination airport: the city's own, else its country's, else the worldwide one. */
export function destinationImage(code: string): string {
  return cityImages[code] ?? countryForAirport(code)?.image ?? "/images/destinations/worldwide.jpg";
}
