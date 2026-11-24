/**
 * ⚠️ SAMPLE DATA — for building the UI only. Prices, airlines and dates are made up.
 * Replace with real, checked offers from Sanity (Phase 5) before launch.
 * (The on-page "sample fares" notice was removed at the client's request, 24 Nov 2026: these must be
 * replaced with real, checked fares before the site goes live.)
 *
 * Shape mirrors the planned Sanity `offer` document so the swap only touches `src/lib/offers.ts`.
 */

export type Cabin = "economy" | "premium-economy" | "business" | "first";
export type TripType = "return" | "one-way";

export type Offer = {
  id: string;
  from: string; // IATA, UK airport
  to: string; // IATA, destination (Africa first, worldwide too)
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

  // ---- Optional detail for the flight details page (/flights/[offerId]). ----
  // Only fill these from the actual fare. Anything missing is shown as "to be confirmed",
  // never guessed from generic airline policy.
  itinerary?: { outbound: Journey; inbound?: Journey };
  baggageDetail?: { personal?: Allowance; cabin?: Allowance; checked?: Allowance };
  conditions?: FareConditions;
  /** true only when the fare is known to include taxes and fees. */
  taxesIncluded?: boolean;
};

/** One flight. Times are LOCAL to each airport, ISO without offset: "2027-02-04T11:40". */
export type Segment = {
  from: string; // IATA
  to: string; // IATA
  depart?: string;
  arrive?: string;
  airline?: string;
  flightNo?: string;
  aircraft?: string;
  /** Flying time in minutes (needed for journey totals across time zones). */
  durationMins?: number;
  departTerminal?: string;
  arriveTerminal?: string;
};

export type Journey = {
  segments: Segment[];
  /** Separate tickets: the traveller re-checks bags and the airline may not protect the connection. */
  selfTransfer?: boolean;
};

export type Allowance = {
  pieces?: number;
  weightKg?: number;
  dimensions?: string; // "55 × 40 × 23 cm"
  note?: string;
};

export type FareRuleStatus = "included" | "charge" | "not-included";
export type FareRule = { status: FareRuleStatus; detail?: string };

export type FareConditions = {
  refund?: FareRule;
  changes?: FareRule;
  seatSelection?: FareRule;
  meals?: FareRule;
  ticketingDeadline?: string; // ISO date
  /** Longer fare-rule text shown under "Full fare conditions". */
  fullText?: string;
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
  // Christmas-window sample (travel in December), so the seasonal section has a real date match.
  { id: "lhr-los-xmas", from: "LHR", to: "LOS", airline: "British Airways", cabin: "economy", trip: "return", priceGBP: 895, stops: 0, durationMins: 390, baggage: "2 × 23 kg", travelFrom: "2026-12-05", travelTo: "2027-01-08", lastChecked: "2026-11-18", expiresAt: "2026-12-01" },
  // Worldwide samples (Africa is the focus; we quote everywhere).
  { id: "lhr-dxb-01", from: "LHR", to: "DXB", airline: "Emirates", cabin: "economy", trip: "return", priceGBP: 389, stops: 0, durationMins: 420, baggage: "2 × 23 kg", travelFrom: "2027-01-10", travelTo: "2027-03-31", lastChecked: "2026-11-17", expiresAt: "2027-01-10", featured: true },
  { id: "man-dxb-01", from: "MAN", to: "DXB", airline: "Emirates", cabin: "economy", trip: "return", priceGBP: 412, stops: 0, durationMins: 425, baggage: "2 × 23 kg", travelFrom: "2027-01-15", travelTo: "2027-03-31", lastChecked: "2026-11-16", expiresAt: "2027-01-15" },
  { id: "lhr-isb-01", from: "LHR", to: "ISB", airline: "Qatar Airways", cabin: "economy", trip: "return", priceGBP: 585, stops: 1, via: "DOH", durationMins: 640, baggage: "2 × 23 kg", travelFrom: "2027-01-10", travelTo: "2027-03-31", lastChecked: "2026-11-17", expiresAt: "2027-01-10", featured: true },
  { id: "man-lhe-01", from: "MAN", to: "LHE", airline: "Turkish Airlines", cabin: "economy", trip: "return", priceGBP: 558, stops: 1, via: "IST", durationMins: 700, baggage: "2 × 23 kg", travelFrom: "2027-01-20", travelTo: "2027-03-31", lastChecked: "2026-11-16", expiresAt: "2027-01-15" },
  { id: "lhr-del-01", from: "LHR", to: "DEL", airline: "Air India", cabin: "economy", trip: "return", priceGBP: 499, stops: 0, durationMins: 520, baggage: "2 × 23 kg", travelFrom: "2027-01-10", travelTo: "2027-03-31", lastChecked: "2026-11-17", expiresAt: "2027-01-10", featured: true },
  { id: "lhr-bom-01", from: "LHR", to: "BOM", airline: "Virgin Atlantic", cabin: "economy", trip: "return", priceGBP: 529, stops: 0, durationMins: 560, baggage: "2 × 23 kg", travelFrom: "2027-01-15", travelTo: "2027-03-31", lastChecked: "2026-11-15", expiresAt: "2027-01-15" },
  { id: "lhr-jfk-01", from: "LHR", to: "JFK", airline: "Virgin Atlantic", cabin: "economy", trip: "return", priceGBP: 429, stops: 0, durationMins: 480, baggage: "1 × 23 kg", travelFrom: "2027-01-10", travelTo: "2027-03-31", lastChecked: "2026-11-17", expiresAt: "2027-01-10", featured: true },
  { id: "lhr-yyz-01", from: "LHR", to: "YYZ", airline: "Air Canada", cabin: "economy", trip: "return", priceGBP: 468, stops: 0, durationMins: 495, baggage: "1 × 23 kg", travelFrom: "2027-01-15", travelTo: "2027-03-31", lastChecked: "2026-11-16", expiresAt: "2027-01-15" },
  { id: "lhr-bkk-01", from: "LHR", to: "BKK", airline: "Thai Airways", cabin: "economy", trip: "return", priceGBP: 612, stops: 0, durationMins: 690, baggage: "1 × 30 kg", travelFrom: "2027-01-10", travelTo: "2027-03-31", lastChecked: "2026-11-17", expiresAt: "2027-01-10", featured: true },
  // Expired on purpose: proves the expiry filter hides stale fares.
  { id: "lhr-cpt-old", from: "LHR", to: "CPT", airline: "British Airways", cabin: "economy", trip: "return", priceGBP: 699, stops: 0, durationMins: 705, baggage: "1 × 23 kg", travelFrom: "2026-11-01", travelTo: "2026-12-15", lastChecked: "2026-10-20", expiresAt: "2026-11-01" },
];

/**
 * ⚠️ SAMPLE detail for two fares, so the flight details page can be built and tested with a direct
 * flight (lhr-los-01) and a connecting flight with an overnight layover on the way home
 * (lhr-los-03). Times, flight numbers, aircraft and fare rules are MADE UP. Every other fare has no
 * detail, which exercises the "to be confirmed" states. Remove with the rest of the sample data.
 */
const sampleDetails: Record<string, Partial<Offer>> = {
  "lhr-los-01": {
    itinerary: {
      outbound: {
        segments: [
          { from: "LHR", to: "LOS", depart: "2027-01-14T10:25", arrive: "2027-01-14T17:55", airline: "British Airways", flightNo: "BA 075", aircraft: "Boeing 787-9", durationMins: 390, departTerminal: "5" },
        ],
      },
      inbound: {
        segments: [
          { from: "LOS", to: "LHR", depart: "2027-01-28T23:15", arrive: "2027-01-29T05:35", airline: "British Airways", flightNo: "BA 074", aircraft: "Boeing 787-9", durationMins: 380, arriveTerminal: "5" },
        ],
      },
    },
    baggageDetail: {
      cabin: { pieces: 1, weightKg: 23, dimensions: "56 × 45 × 25 cm" },
      checked: { pieces: 2, weightKg: 23 },
    },
  },
  "lhr-los-03": {
    itinerary: {
      outbound: {
        segments: [
          { from: "LHR", to: "IST", depart: "2027-02-04T11:40", arrive: "2027-02-04T17:55", airline: "Turkish Airlines", flightNo: "TK 1986", aircraft: "Airbus A321neo", durationMins: 195, departTerminal: "2" },
          { from: "IST", to: "LOS", depart: "2027-02-04T19:25", arrive: "2027-02-04T23:50", airline: "Turkish Airlines", flightNo: "TK 625", aircraft: "Airbus A330-300", durationMins: 385 },
        ],
      },
      inbound: {
        segments: [
          { from: "LOS", to: "IST", depart: "2027-02-17T13:10", arrive: "2027-02-17T21:30", airline: "Turkish Airlines", flightNo: "TK 626", aircraft: "Airbus A330-300", durationMins: 380 },
          { from: "IST", to: "LHR", depart: "2027-02-18T08:30", arrive: "2027-02-18T09:20", airline: "Turkish Airlines", flightNo: "TK 1979", aircraft: "Airbus A321neo", durationMins: 230, arriveTerminal: "2" },
        ],
      },
    },
    baggageDetail: {
      personal: { pieces: 1, note: "Small bag that fits under the seat in front" },
      cabin: { pieces: 1, weightKg: 8, dimensions: "55 × 40 × 23 cm" },
      checked: { pieces: 2, weightKg: 23 },
    },
    conditions: {
      refund: { status: "charge", detail: "Refundable before departure, less a cancellation fee" },
      changes: { status: "charge", detail: "Date changes allowed for a fee, plus any fare difference" },
      seatSelection: { status: "charge", detail: "Standard seats free at check-in; advance selection is chargeable" },
      meals: { status: "included", detail: "Meals and soft drinks on both flights" },
      fullText:
        "Changes must be made before the first flight departs. Any difference in fare or taxes is payable at the time of change. Unused tickets may be partly refundable; our team will confirm the exact amounts with your quotation.",
    },
    taxesIncluded: true,
  },
};
for (const o of offers) Object.assign(o, sampleDetails[o.id]);
