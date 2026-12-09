import { routes } from "@/config/site";

/**
 * Trip interests: the context a homepage promo or hero CTA carries into an enquiry form (5 Dec 2026).
 * One curated list, keyed by a short URL id (`?interest=<id>`), so a link can never inject free text and the
 * server can resolve the id back to its label for the team email. Content only: no prices, availability or
 * package details.
 *
 * - "flight" interests open /request-a-quote. Single destination → `to` (airport code, the form shows
 *   "City (CODE)"). Several cities → no airport is guessed: the destination field gets the full `label`
 *   ("Rome & Venice") and the team sees the interest in the email.
 * - "holiday" interests open the /holidays form (#holiday-form). `destination` and `holidayStyle` (must be a
 *   label from `holidayStyles` in src/data/holidays.ts) are preselected; every field stays editable.
 */
export type TripInterest =
  | { id: string; label: string; form: "flight"; to?: string }
  | { id: string; label: string; form: "holiday"; destination?: string; holidayStyle?: string };

export const tripInterests = [
  // Homepage hero: Europe slide (promo card)
  { id: "paris-amsterdam", label: "Paris & Amsterdam", form: "flight" },
  { id: "rome-venice", label: "Rome & Venice", form: "flight" },
  { id: "barcelona-malaga", label: "Barcelona & Málaga", form: "flight" },
  // Homepage hero: USA & Canada slide (promo card)
  { id: "florida-california", label: "Florida & California", form: "flight" },
  // Homepage hero: honeymoon slide
  { id: "maldives-honeymoon", label: "Maldives honeymoon", form: "holiday", destination: "Maldives", holidayStyle: "Honeymoon holidays" },
  { id: "honeymoon", label: "Honeymoon", form: "holiday", holidayStyle: "Honeymoon holidays" },
  // Homepage hero: slide CTAs with a region
  { id: "europe", label: "Europe holiday", form: "holiday", destination: "Europe" },
  { id: "usa-canada", label: "USA & Canada holiday", form: "holiday", destination: "USA & Canada" },
] as const satisfies readonly TripInterest[];

export type TripInterestId = (typeof tripInterests)[number]["id"];

/** Looks up an interest by id (from a URL or a request body). Unknown or missing → undefined. */
export function tripInterestById(id: unknown): TripInterest | undefined {
  return typeof id === "string" ? (tripInterests as readonly TripInterest[]).find((t) => t.id === id) : undefined;
}

/** Link that opens the right form with this interest preselected. */
export function tripInterestHref(id: TripInterestId): string {
  const t = tripInterestById(id)!;
  return t.form === "holiday" ? `/holidays?interest=${t.id}#holiday-form` : `${routes.quote}?interest=${t.id}`;
}
