import type { Offer } from "@/data/offers";
import { countries, countryForAirport, countryRegion, type Country } from "@/data/countries";
import type { Region } from "@/data/airports";
import { regions } from "@/data/airports";
import type { PhotoCredit } from "@/data/country-explore";
import { explorePhotos } from "@/data/explore-photos";
import { getLiveOffers } from "@/lib/offers";

/** Live fares to any airport in the country, cheapest first (getLiveOffers is already sorted). */
export async function getCountryFares(c: Country): Promise<Offer[]> {
  return (await getLiveOffers()).filter((o) => c.airports.includes(o.to));
}

/**
 * Lowest publishable "from" fare, economy preferred. Only fares with a supplier-verified price
 * (`priceGBP` set): route cards without a price never feed a "from £X" claim.
 */
export function fromFare(fares: Offer[]): (Offer & { priceGBP: number }) | undefined {
  const priced = fares.filter((o): o is Offer & { priceGBP: number } => o.fareShown && o.priceGBP != null);
  return priced.find((o) => o.cabin === "economy") ?? priced[0];
}

/** Countries grouped by region in the site's region order, Africa first. */
export function countriesByRegion(): { region: Region; items: Country[] }[] {
  return regions
    .map((region) => ({ region, items: countries.filter((c) => countryRegion(c) === region) }))
    .filter((g) => g.items.length > 0);
}

/**
 * City photos keyed by airport code. Plain paths: public/images/destinations (Unsplash licence, no credit needed).
 * Wikimedia Commons photos come from explore-photos (licence-checked; CC BY / BY-SA need the visible credit that
 * the flight details page shows). A city without its own photo falls back to its COUNTRY photo, which may show
 * another city: so every destination we list fares for must have its own entry here (5 Dec 2026: Lahore was
 * showing Islamabad's Faisal Mosque and Mumbai Delhi's India Gate).
 */
const cityImages: Record<string, string | { src: string; credit: PhotoCredit }> = {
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
  LHE: explorePhotos["routes/lahore"], // Badshahi Mosque, Lahore (Zapata1000, CC BY-SA 4.0)
  BOM: explorePhotos["routes/mumbai"], // Taj Mahal Palace hotel + Gateway of India, Mumbai (iMahesh, CC BY-SA 4.0)
};

/** Only return a photo when its city is the airport's destination. */
export function destinationCityPhoto(code: string): { src: string; credit?: PhotoCredit } | undefined {
  const city = cityImages[code];
  return typeof city === "string" ? { src: city } : city;
}

/** Best photo for a destination airport (+ its credit when the licence needs one): city, else country, else worldwide. */
export function destinationPhoto(code: string): { src: string; credit?: PhotoCredit } {
  return destinationCityPhoto(code) ?? { src: countryForAirport(code)?.image ?? "/images/destinations/worldwide.jpg" };
}

export function destinationImage(code: string): string {
  return destinationPhoto(code).src;
}
