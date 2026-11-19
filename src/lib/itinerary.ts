import type { Journey, Segment } from "@/data/offers";

/**
 * Itinerary maths. Segment times are local to each airport, so we only ever subtract two times
 * taken at the SAME airport (a layover) or compare calendar dates. Journey totals add flying time
 * (`durationMins`) to layovers, so no time-zone data is needed.
 */

const asUTC = (local: string) => Date.parse(`${local}:00Z`);
const minutesBetween = (a: string, b: string) => Math.round((asUTC(b) - asUTC(a)) / 60000);
const dayDiff = (a: string, b: string) => Math.round((asUTC(`${b.slice(0, 10)}T00:00`) - asUTC(`${a.slice(0, 10)}T00:00`)) / 864e5);

export type Layover = {
  airport: string;
  mins?: number;
  /** Arrive one calendar day, leave the next. */
  overnight: boolean;
  terminalChange?: { from: string; to: string };
};

export type JourneySummary = {
  from: string;
  to: string;
  depart?: string;
  arrive?: string;
  /** Total door-to-door time, only when every segment and layover is known. */
  totalMins?: number;
  stops: number;
  /** Calendar days between departure and arrival (local dates), e.g. 1 → "+1". */
  arrivalDayOffset: number;
  layovers: Layover[];
  selfTransfer: boolean;
};

function layoverBetween(a: Segment, b: Segment): Layover {
  const mins = a.arrive && b.depart ? minutesBetween(a.arrive, b.depart) : undefined;
  const overnight = !!(a.arrive && b.depart && dayDiff(a.arrive, b.depart) > 0);
  const terminalChange =
    a.arriveTerminal && b.departTerminal && a.arriveTerminal !== b.departTerminal
      ? { from: a.arriveTerminal, to: b.departTerminal }
      : undefined;
  return { airport: a.to, mins, overnight, terminalChange };
}

export function summariseJourney(j: Journey): JourneySummary {
  const segs = j.segments;
  const first = segs[0];
  const last = segs[segs.length - 1];
  const layovers = segs.slice(1).map((s, i) => layoverBetween(segs[i], s));

  const flying = segs.every((s) => s.durationMins != null) ? segs.reduce((t, s) => t + (s.durationMins ?? 0), 0) : undefined;
  const waiting = layovers.every((l) => l.mins != null) ? layovers.reduce((t, l) => t + (l.mins ?? 0), 0) : undefined;

  return {
    from: first.from,
    to: last.to,
    depart: first.depart,
    arrive: last.arrive,
    totalMins: flying != null && waiting != null ? flying + waiting : undefined,
    stops: segs.length - 1,
    arrivalDayOffset: first.depart && last.arrive ? dayDiff(first.depart, last.arrive) : 0,
    layovers,
    selfTransfer: !!j.selfTransfer,
  };
}
