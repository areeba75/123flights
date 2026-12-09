import { Plane } from "lucide-react";
import type { Journey, Offer } from "@/data/offers";
import { airportByCode } from "@/lib/search";
import { formatDayDate, formatDuration, formatTime, stopsLabel } from "@/lib/format";
import { summariseJourney } from "@/lib/itinerary";
import { cn } from "@/lib/utils";

const cityOf = (code: string) => airportByCode(code)?.city ?? code;
const airportName = (code: string) => {
  const a = airportByCode(code);
  if (!a) return code;
  // "Dubai International" already names the city; "Heathrow" needs it ("London Heathrow").
  if (!a.name || a.name === a.city) return a.city;
  return a.name.startsWith(a.city) ? a.name : `${a.city} ${a.name}`;
};

/** One direction: [time · code · airport] —— duration / stops —— [time · code · airport]. */
function JourneyRow({ label, journey, fromCode, toCode, typicalMins, stops, via }: {
  label: string;
  journey?: Journey;
  fromCode: string;
  toCode: string;
  typicalMins?: number;
  stops: number;
  via?: string;
}) {
  const s = journey ? summariseJourney(journey) : undefined;
  const depart = s?.depart;
  const arrive = s?.arrive;
  const total = s?.totalMins ?? typicalMins;
  const nStops = s?.stops ?? stops;
  const viaCode = s?.layovers[0]?.airport ?? via;
  const stopText = stopsLabel(nStops, viaCode ? cityOf(viaCode) : undefined);
  const durationText = total != null ? `${formatDuration(total)}${s?.totalMins == null ? " typical" : ""}` : "Duration on request";

  // One plain sentence for screen readers; the visual layout is aria-hidden.
  const spoken = [
    `${label}:`,
    depart ? `departs ${airportName(fromCode)} at ${formatTime(depart)} on ${formatDayDate(depart)},` : `from ${airportName(fromCode)},`,
    arrive ? `arrives ${airportName(toCode)} at ${formatTime(arrive)} on ${formatDayDate(arrive)}.` : `to ${airportName(toCode)}.`,
    `${durationText}, ${stopText.toLowerCase()}.`,
    !depart ? "Flight times available on request." : "",
  ].join(" ");

  const time = (t?: string) =>
    t ? <span className="font-display text-xl tabular-nums text-navy sm:text-3xl">{formatTime(t)}</span> : <span className="text-xs font-semibold text-muted sm:text-sm">Time on request</span>;

  return (
    <div className="py-5 first:pt-0 last:pb-0">
      <p className="sr-only">{spoken}</p>
      <div aria-hidden>
        <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[0.12em] text-primary">
          {label}
          {depart && <span className="font-semibold normal-case tracking-normal text-muted">{formatDayDate(depart)}</span>}
        </p>
        <div className="grid grid-cols-[auto_minmax(4.5rem,1fr)_auto] items-center gap-2 sm:gap-6">
          <div>
            {time(depart)}
            <p className="mt-1 font-display text-2xl leading-none text-navy sm:text-3xl">{fromCode}</p>
            <p className="mt-1 max-w-[9rem] text-xs text-muted sm:max-w-none sm:text-sm">{airportName(fromCode)}</p>
          </div>

          <div className="flex min-w-0 flex-col items-center gap-1.5 text-center">
            <span className="text-balance text-xs font-semibold tabular-nums leading-tight text-navy sm:whitespace-nowrap sm:text-sm">{durationText}</span>
            <span className="relative flex w-full items-center">
              <span className="size-2 shrink-0 rounded-full border-2 border-primary bg-white" />
              <span className="h-0.5 flex-1 bg-line" />
              {nStops > 0 && <span className="mx-1 size-2 shrink-0 rounded-full bg-primary/60" title={viaCode ? cityOf(viaCode) : undefined} />}
              {nStops > 0 && <span className="h-0.5 flex-1 bg-line" />}
              <Plane className="size-4 shrink-0 fill-primary text-primary" />
            </span>
            <span className={cn("max-w-full truncate rounded-full px-2.5 py-0.5 text-xs font-semibold", nStops === 0 ? "bg-accent-soft text-primary-strong" : "bg-mist text-navy")}>
              <span className="sm:hidden">{stopsLabel(nStops)}</span>
              <span className="hidden sm:inline">{stopText}</span>
            </span>
          </div>

          <div className="text-right">
            <span className="inline-flex items-center justify-end gap-1.5">
              {s && s.arrivalDayOffset > 0 && (
                <span className="rounded-md bg-navy px-1.5 py-0.5 text-xs font-bold leading-none text-white" title={`Arrives ${s.arrivalDayOffset} day${s.arrivalDayOffset > 1 ? "s" : ""} later`}>
                  +{s.arrivalDayOffset}
                </span>
              )}
              {time(arrive)}
            </span>
            <p className="mt-1 font-display text-2xl leading-none text-navy sm:text-3xl">{toCode}</p>
            <p className="mt-1 ml-auto max-w-[9rem] text-xs text-muted sm:max-w-none sm:text-sm">{airportName(toCode)}</p>
          </div>
        </div>
        {arrive && depart && arrive.slice(0, 10) !== depart.slice(0, 10) && (
          <p className="mt-2 text-right text-xs text-muted">Arrives {formatDayDate(arrive)}</p>
        )}
      </div>
    </div>
  );
}

/** Flight schedule: each direction's times and duration, separated by a tear line. */
export default function FlightOverview({ offer }: { offer: Offer }) {
  const it = offer.itinerary;
  const flightNos = [...new Set((it?.outbound.segments ?? []).map((s) => s.flightNo).filter(Boolean))];

  // Airline, cabin, trip and stops are in the hero's boarding pass: this card only adds the schedule.
  return (
    <section aria-labelledby="overview-title" className="overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line px-5 py-4 sm:px-7">
        <h2 id="overview-title" className="font-display text-xl text-navy">
          Flight schedule
        </h2>
        <p className="text-sm text-muted">
          {offer.airline} · {flightNos.length ? `Flight ${flightNos.join(" + ")}` : "Flight numbers confirmed with your quote"}
        </p>
      </div>

      <div className={cn("px-5 pt-6 sm:px-7", it && "pb-6 sm:pb-7")}>
        <JourneyRow
          label="Outbound"
          journey={it?.outbound}
          fromCode={offer.from}
          toCode={offer.to}
          typicalMins={offer.durationMins ?? undefined}
          stops={offer.stops}
          via={offer.via}
        />
        {offer.trip === "return" && (
          <>
            {/* Tear line with punched notches (the page background shows through). */}
            <div aria-hidden className="relative -mx-5 my-1 border-t-2 border-dashed border-line sm:-mx-7">
              <span className="absolute -left-3 -top-3 size-6 rounded-full bg-mist ring-1 ring-line" />
              <span className="absolute -right-3 -top-3 size-6 rounded-full bg-mist ring-1 ring-line" />
            </div>
            <JourneyRow label="Return" journey={it?.inbound} fromCode={offer.to} toCode={offer.from} stops={offer.stops} via={offer.via} />
          </>
        )}
      </div>

      {!it && (
        <p className="mx-5 mb-5 mt-5 rounded-xl bg-mist px-4 py-3 text-sm text-muted sm:mx-7 sm:mb-7">
          Exact flight times and numbers are available on request and confirmed with your quotation.
        </p>
      )}
    </section>
  );
}
