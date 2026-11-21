import { Clock, MessageSquareText, SearchCheck } from "lucide-react";
import type { Cabin } from "@/data/offers";

/** The three enquiry steps (used on /flights "Visiting family" and the flight details page). */
export const enquirySteps = [
  { icon: MessageSquareText, title: "Tell us where and when", text: "Send your route, dates and travellers in one short form." },
  { icon: SearchCheck, title: "We check the airlines", text: "A real travel agent compares fares and routes for your dates." },
  { icon: Clock, title: "Fares sent within hours", text: "We email or call you with the options. No payment to enquire." },
];

/**
 * Content for the /flights page visual sections. Photos are from Unsplash (free Unsplash licence,
 * no attribution required), saved locally in public/images/cabins and public/images/flights:
 *   economy DSOohFTAfno · premium-economy tTfDMaRq-FE · business 8cLutd4Z8QY · first 37J8TymWXVA
 *   family-gate m8TQz6FRrUk · window-sunset oCdVtGFeDC0
 * Copy stays generic: cabin features vary by airline and route, so nothing here promises a product.
 */

export type CabinCard = { cabin: Cabin; label: string; line: string; image: string; alt: string };

export const cabinCards: CabinCard[] = [
  {
    cabin: "economy",
    label: "Economy",
    line: "The best-value way to fly long haul. We confirm the baggage for your fare.",
    image: "/images/cabins/economy.jpg",
    alt: "Rows of economy seats with seat-back screens in a long-haul aircraft cabin",
  },
  {
    cabin: "premium-economy",
    label: "Premium economy",
    line: "More legroom and a wider seat, for a smaller step up in price.",
    image: "/images/cabins/premium-economy.jpg",
    alt: "Passengers seated in an aircraft cabin with seat-back screens",
  },
  {
    cabin: "business",
    label: "Business",
    line: "Arrive rested: many long-haul business seats turn into a flat bed.",
    image: "/images/cabins/business.jpg",
    alt: "A business class seat with a cushion beside the aircraft window",
  },
  {
    cabin: "first",
    label: "First",
    line: "Private suites on selected airlines and routes. Ask us what's available.",
    image: "/images/cabins/first.jpg",
    alt: "A first class suite with a large screen, cushion and blanket",
  },
];

/**
 * Airport positions for the route map graphic (decimal degrees). Only airports listed here get a
 * dot. The map is public/images/graphics/world-dots.svg, an equirectangular crop of Natural Earth
 * 110m land (public domain): longitude -100 → 130, latitude 62 → -38, viewBox 1000 × 434.8.
 * `label` = where the city name sits relative to its dot (desktop only); omit to show a dot only.
 */
export const MAP_BOUNDS = { west: -100, east: 130, north: 62, south: -38, width: 1000, height: 434.8 };

export type MapPoint = { lat: number; lon: number; label?: "left" | "right" | "top" | "bottom" };

export const mapAirports: Record<string, MapPoint> = {
  LHR: { lat: 51.47, lon: -0.45 },
  LOS: { lat: 6.58, lon: 3.32, label: "right" },
  ACC: { lat: 5.6, lon: -0.17, label: "left" },
  ABV: { lat: 9.0, lon: 7.26 },
  NBO: { lat: -1.32, lon: 36.93, label: "right" },
  JNB: { lat: -26.14, lon: 28.24, label: "right" },
  CPT: { lat: -33.97, lon: 18.6, label: "left" },
  DXB: { lat: 25.25, lon: 55.36, label: "left" },
  ISB: { lat: 33.55, lon: 72.83 },
  LHE: { lat: 31.52, lon: 74.4 },
  DEL: { lat: 28.56, lon: 77.1, label: "right" },
  BOM: { lat: 19.09, lon: 72.87, label: "bottom" },
  JFK: { lat: 40.64, lon: -73.78, label: "bottom" },
  YYZ: { lat: 43.68, lon: -79.63, label: "top" },
  BKK: { lat: 13.69, lon: 100.75, label: "bottom" },
};

/** Map coordinates (viewBox units) for a lat/lon. */
export function project({ lat, lon }: { lat: number; lon: number }) {
  const b = MAP_BOUNDS;
  return { x: ((lon - b.west) / (b.east - b.west)) * b.width, y: ((b.north - lat) / (b.north - b.south)) * b.height };
}
