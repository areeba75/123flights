import type { Cabin, TripType } from "@/data/offers";

// British formats only (CLAUDE.md rule 6): "17 Nov 2026", "£689".

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const monthFmt = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
const gbpFmt = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });

/** ISO "2026-11-17" → "17 Nov 2026" */
export const formatDate = (iso: string) => dateFmt.format(new Date(`${iso}T00:00:00Z`));

/** "2027-01-12" → "Jan 2027" */
export const formatMonth = (iso: string) => monthFmt.format(new Date(`${iso}T00:00:00Z`));

export const formatGBP = (amount: number) => gbpFmt.format(amount);

/** 670 → "11h 10m" */
export const formatDuration = (mins: number) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
};

export const cabinLabel: Record<Cabin, string> = {
  economy: "Economy",
  "premium-economy": "Premium economy",
  business: "Business",
  first: "First",
};

export const tripLabel: Record<TripType, string> = { return: "Return", "one-way": "One way" };

export const stopsLabel = (stops: number, via?: string) =>
  stops === 0 ? "Direct" : `${stops} stop${stops > 1 ? "s" : ""}${via ? ` via ${via}` : ""}`;
