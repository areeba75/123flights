import type { Offer } from "@/data/offers";
import { countries, countryRegion, type Country } from "@/data/countries";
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
