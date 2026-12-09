import { allAirports, moreUkAirports, ukAirports } from "@/data/airports";

/** UK airports a search may depart from (the four with listed routes, plus other UK airports we quote from). */
const departures = [...ukAirports, ...moreUkAirports];
const isUk = (code: string) => departures.some((a) => a.code === code);
import type { Cabin, TripType } from "@/data/offers";

export type FlightSearch = {
  from?: string;
  to?: string;
  depart?: string;
  ret?: string;
  trip: TripType;
  travellers: number;
  cabin: Cabin;
};

type RawParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const isISODate = (v?: string) => !!v && /^\d{4}-\d{2}-\d{2}$/.test(v);
const cabins: Cabin[] = ["economy", "premium-economy", "business", "first"];

/**
 * Why a requested route can't be searched. "invalid" = not a recognised airport code; "not-uk" = a known
 * airport that is not a UK departure; "uk-destination" = a UK airport given as the destination; "same" = from = to.
 * `value` is the cleaned code, only when it is short and alphanumeric (safe to show); otherwise undefined.
 */
export type SearchIssue = { field: "from" | "to"; kind: "invalid" | "not-uk" | "uk-destination" | "same"; value?: string };

/** Trim + upper-case; blank → undefined (so "?to=" behaves like no destination). */
const clean = (v: string | string[] | undefined) => {
  const t = first(v)?.trim().toUpperCase();
  return t ? t : undefined;
};
const safe = (v: string) => (/^[A-Z0-9]{1,8}$/.test(v) ? v : undefined);
const isCode = (v: string) => /^[A-Z]{3}$/.test(v);

/**
 * Parse search params AND report what was wrong with them (5 Dec 2026 fix). An unknown or unsupported airport is
 * returned as an issue instead of being silently dropped: dropping `to=ZZZ` used to turn it into "any destination"
 * and list unrelated fares. Blank params are not issues (they mean "any").
 */
export function validateSearch(params: RawParams): { search: FlightSearch; issues: SearchIssue[] } {
  const search = parseSearch(params);
  const issues: SearchIssue[] = [];
  const from = clean(params.from);
  const to = clean(params.to);
  if (from && !search.from) {
    issues.push({ field: "from", kind: isCode(from) && airportByCode(from) ? "not-uk" : "invalid", value: safe(from) });
  }
  if (to && from && to === from && isCode(to)) issues.push({ field: "to", kind: "same", value: safe(to) });
  else if (to && !search.to) issues.push({ field: "to", kind: isCode(to) && isUk(to) ? "uk-destination" : "invalid", value: safe(to) });
  return { search, issues };
}

/**
 * Parse and validate search query params. Anything unknown is dropped, never echoed back raw. Callers that list
 * results must use `validateSearch` so a dropped airport is reported, not treated as "any".
 * from: a UK airport · to: any known airport outside the UK (and never the same as from).
 */
export function parseSearch(params: RawParams): FlightSearch {
  const from = clean(params.from);
  const to = clean(params.to);
  const depart = first(params.depart);
  const ret = first(params.return);
  const cabin = first(params.cabin) as Cabin;
  const travellers = Number(first(params.travellers));

  return {
    from: from && isCode(from) && isUk(from) ? from : undefined,
    to: to && isCode(to) && to !== from && !isUk(to) && airportByCode(to) ? to : undefined,
    depart: isISODate(depart) ? depart : undefined,
    ret: isISODate(ret) ? ret : undefined,
    trip: first(params.trip) === "one-way" ? "one-way" : "return",
    travellers: Number.isInteger(travellers) && travellers >= 1 && travellers <= 9 ? travellers : 1,
    cabin: cabins.includes(cabin) ? cabin : "economy",
  };
}

/** Any known airport by IATA code (UK, Africa, worldwide and connection hubs). */
export const airportByCode = (code?: string) => allAirports.find((a) => a.code === code);
