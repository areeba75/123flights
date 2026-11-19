import { africaAirports, africaExtra, allAirports, ukAirports, worldAirports } from "@/data/airports";

/** Destinations a link may preselect: Africa first, plus worldwide. */
const destinations = [...africaAirports, ...africaExtra, ...worldAirports];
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

/** Parse and validate search query params. Anything unknown is dropped, never echoed back raw. */
export function parseSearch(params: RawParams): FlightSearch {
  const from = first(params.from)?.toUpperCase();
  const to = first(params.to)?.toUpperCase();
  const depart = first(params.depart);
  const ret = first(params.return);
  const cabin = first(params.cabin) as Cabin;
  const travellers = Number(first(params.travellers));

  return {
    from: ukAirports.some((a) => a.code === from) ? from : undefined,
    to: destinations.some((a) => a.code === to) ? to : undefined,
    depart: isISODate(depart) ? depart : undefined,
    ret: isISODate(ret) ? ret : undefined,
    trip: first(params.trip) === "one-way" ? "one-way" : "return",
    travellers: Number.isInteger(travellers) && travellers >= 1 && travellers <= 9 ? travellers : 1,
    cabin: cabins.includes(cabin) ? cabin : "economy",
  };
}

/** Any known airport by IATA code (UK, Africa, worldwide and connection hubs). */
export const airportByCode = (code?: string) => allAirports.find((a) => a.code === code);
