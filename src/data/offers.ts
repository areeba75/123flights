/**
 * ⚠️ SAMPLE DATA — for building the UI only. Prices, airlines and dates are made up.
 * Replace with real, checked offers from Sanity (Phase 5) before launch.
 * While `OFFERS_ARE_SAMPLE` is true, every fare list shows a visible "sample fares" notice.
 *
 * Shape mirrors the planned Sanity `offer` document so the swap only touches `src/lib/offers.ts`.
 */

export const OFFERS_ARE_SAMPLE = true;

export type Cabin = "economy" | "premium-economy" | "business" | "first";
export type TripType = "return" | "one-way";

export type Offer = {
  id: string;
  from: string; // IATA, UK airport
  to: string; // IATA, African airport
  airline: string;
  cabin: Cabin;
  trip: TripType;
  /** Indicative fare per person in GBP, whole pounds. */
  priceGBP: number;
  stops: number;
  via?: string; // IATA of the connection, when stops > 0
  /** Typical outbound journey time in minutes. */
  durationMins: number;
  baggage: string;
  /** Dates this fare was seen for (ISO). */
  travelFrom: string;
  travelTo: string;
  lastChecked: string; // ISO date
  expiresAt: string; // ISO date — offer hidden after this
  featured?: boolean;
};

export const offers: Offer[] = [
  { id: "lhr-los-01", from: "LHR", to: "LOS", airline: "British Airways", cabin: "economy", trip: "return", priceGBP: 689, stops: 0, durationMins: 390, baggage: "2 × 23 kg", travelFrom: "2027-01-12", travelTo: "2027-03-20", lastChecked: "2026-11-17", expiresAt: "2027-01-10", featured: true },
  { id: "lhr-los-02", from: "LHR", to: "LOS", airline: "Virgin Atlantic", cabin: "economy", trip: "return", priceGBP: 712, stops: 0, durationMins: 395, baggage: "2 × 23 kg", travelFrom: "2027-01-15", travelTo: "2027-03-31", lastChecked: "2026-11-16", expiresAt: "2027-01-10" },
  { id: "lhr-los-03", from: "LHR", to: "LOS", airline: "Turkish Airlines", cabin: "economy", trip: "return", priceGBP: 548, stops: 1, via: "IST", durationMins: 670, baggage: "2 × 23 kg", travelFrom: "2027-02-01", travelTo: "2027-04-15", lastChecked: "2026-11-17", expiresAt: "2027-01-31" },
  { id: "lhr-los-04", from: "LHR", to: "LOS", airline: "British Airways", cabin: "business", trip: "return", priceGBP: 2840, stops: 0, durationMins: 390, baggage: "2 × 32 kg", travelFrom: "2027-01-12", travelTo: "2027-03-20", lastChecked: "2026-11-15", expiresAt: "2027-01-10" },
  { id: "man-los-01", from: "MAN", to: "LOS", airline: "KLM", cabin: "economy", trip: "return", priceGBP: 624, stops: 1, via: "AMS", durationMins: 610, baggage: "2 × 23 kg", travelFrom: "2027-01-20", travelTo: "2027-03-31", lastChecked: "2026-11-17", expiresAt: "2027-01-15", featured: true },
  { id: "man-los-02", from: "MAN", to: "LOS", airline: "Emirates", cabin: "economy", trip: "return", priceGBP: 758, stops: 1, via: "DXB", durationMins: 1120, baggage: "2 × 23 kg", travelFrom: "2027-02-01", travelTo: "2027-04-30", lastChecked: "2026-11-14", expiresAt: "2027-01-31" },
  { id: "lhr-abv-01", from: "LHR", to: "ABV", airline: "British Airways", cabin: "economy", trip: "return", priceGBP: 702, stops: 0, durationMins: 385, baggage: "2 × 23 kg", travelFrom: "2027-01-12", travelTo: "2027-03-20", lastChecked: "2026-11-16", expiresAt: "2027-01-10" },
  { id: "lhr-acc-01", from: "LHR", to: "ACC", airline: "British Airways", cabin: "economy", trip: "return", priceGBP: 598, stops: 0, durationMins: 400, baggage: "2 × 23 kg", travelFrom: "2027-01-10", travelTo: "2027-03-31", lastChecked: "2026-11-17", expiresAt: "2027-01-10", featured: true },
  { id: "lgw-acc-01", from: "LGW", to: "ACC", airline: "Royal Air Maroc", cabin: "economy", trip: "return", priceGBP: 512, stops: 1, via: "CMN", durationMins: 720, baggage: "1 × 23 kg", travelFrom: "2027-02-01", travelTo: "2027-04-15", lastChecked: "2026-11-15", expiresAt: "2027-01-31" },
  { id: "bhx-acc-01", from: "BHX", to: "ACC", airline: "Turkish Airlines", cabin: "economy", trip: "return", priceGBP: 579, stops: 1, via: "IST", durationMins: 760, baggage: "2 × 23 kg", travelFrom: "2027-01-15", travelTo: "2027-03-31", lastChecked: "2026-11-17", expiresAt: "2027-01-15" },
  { id: "lhr-nbo-01", from: "LHR", to: "NBO", airline: "Kenya Airways", cabin: "economy", trip: "return", priceGBP: 634, stops: 0, durationMins: 510, baggage: "2 × 23 kg", travelFrom: "2027-01-10", travelTo: "2027-03-31", lastChecked: "2026-11-17", expiresAt: "2027-01-10", featured: true },
  { id: "lhr-nbo-02", from: "LHR", to: "NBO", airline: "Qatar Airways", cabin: "premium-economy", trip: "return", priceGBP: 1120, stops: 1, via: "DOH", durationMins: 900, baggage: "2 × 23 kg", travelFrom: "2027-02-01", travelTo: "2027-04-30", lastChecked: "2026-11-13", expiresAt: "2027-01-31" },
  { id: "lhr-jnb-01", from: "LHR", to: "JNB", airline: "Virgin Atlantic", cabin: "economy", trip: "return", priceGBP: 745, stops: 0, durationMins: 660, baggage: "1 × 23 kg", travelFrom: "2027-01-10", travelTo: "2027-03-31", lastChecked: "2026-11-16", expiresAt: "2027-01-10", featured: true },
  { id: "man-jnb-01", from: "MAN", to: "JNB", airline: "Emirates", cabin: "economy", trip: "one-way", priceGBP: 468, stops: 1, via: "DXB", durationMins: 1080, baggage: "2 × 23 kg", travelFrom: "2027-02-01", travelTo: "2027-04-30", lastChecked: "2026-11-15", expiresAt: "2027-01-31" },
  { id: "lhr-cpt-01", from: "LHR", to: "CPT", airline: "British Airways", cabin: "economy", trip: "return", priceGBP: 812, stops: 0, durationMins: 705, baggage: "1 × 23 kg", travelFrom: "2027-01-10", travelTo: "2027-03-31", lastChecked: "2026-11-17", expiresAt: "2027-01-10" },
  // Expired on purpose: proves the expiry filter hides stale fares.
  { id: "lhr-cpt-old", from: "LHR", to: "CPT", airline: "British Airways", cabin: "economy", trip: "return", priceGBP: 699, stops: 0, durationMins: 705, baggage: "1 × 23 kg", travelFrom: "2026-11-01", travelTo: "2026-12-15", lastChecked: "2026-10-20", expiresAt: "2026-11-01" },
];
