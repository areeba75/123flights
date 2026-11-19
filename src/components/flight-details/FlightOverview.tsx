import { Plane } from "lucide-react";
import type { Journey, Offer } from "@/data/offers";
import { airportByCode } from "@/lib/search";
import { cabinLabel, formatDayDate, formatDuration, formatTime, stopsLabel, tripLabel } from "@/lib/format";
import { summariseJourney } from "@/lib/itinerary";
import { cn } from "@/lib/utils";

const cityOf = (code: string) => airportByCode(code)?.city ?? code;
const airportName = (code: string) => {
  const a = airportByCode(code);
  return a ? (a.name && a.name !== a.city ? `${a.city} ${a.name}` : a.city) : code;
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
    t ? <span className="font-display text-xl tabular-nums text-navy sm:text-3xl">{formatTime(t)}</span> : <span className="text-sm font-semibold text-muted">Time on request</span>;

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
            <p className="mt-1 font-display text-lg leading-none text-navy">{fromCode}</p>
            <p className="mt-1 max-w-[9rem] text-xs text-muted sm:max-w-none sm:text-sm">{airportName(fromCode)}</p>
          </div>

          <div className="flex min-w-0 flex-col items-center gap-1.5 text-center">
            <span className="whitespace-nowrap text-xs font-semibold tabular-nums text-navy sm:text-sm">{durationText}</span>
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
            <p className="mt-1 font-display text-lg leading-none text-navy">{toCode}</p>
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

/** The at-a-glance card: airline, cabin, trip, stops, and each direction's times and duration. */
export default function FlightOverview({ offer }: { offer: Offer }) {
  const it = offer.itinerary;
  const flightNos = [...new Set((it?.outbound.segments ?? []).map((s) => s.flightNo).filter(Boolean))];
  const initials = offer.airline.split(" ").map((w) => w[0]).join("").slice(0, 2);
  const chip = "rounded-full px-3 py-1 text-xs font-semibold";

  return (
    <section aria-labelledby="overview-title" className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-7">
      <h2 id="overview-title" className="sr-only">Flight overview</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
        <div className="flex items-center gap-3">
          {/* TODO: licensed airline logo if the lead approves; initials until then. */}
          <span aria-hidden className="flex size-12 items-center justify-center rounded-2xl bg-accent-soft font-display text-base text-primary-strong">
            {initials}
          </span>
          <div>
            <p className="font-display text-lg leading-tight text-navy">{offer.airline}</p>
            <p className="text-sm text-muted">{flightNos.length ? `Flight ${flightNos.join(" + ")}` : "Flight numbers confirmed with your quote"}</p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-2" aria-label="Fare type">
          <li className={cn(chip, "bg-mist text-navy")}>{cabinLabel[offer.cabin]}</li>
          <li className={cn(chip, "bg-mist text-navy")}>{tripLabel[offer.trip]}</li>
          <li className={cn(chip, offer.stops === 0 ? "bg-accent-soft text-primary-strong" : "bg-mist text-navy")}>
            {offer.stops === 0 ? "Direct" : "Connecting"}
          </li>
        </ul>
      </div>

      <div className="divide-y divide-line pt-5">
        <JourneyRow
          label="Outbound"
          journey={it?.outbound}
          fromCode={offer.from}
          toCode={offer.to}
          typicalMins={offer.durationMins}
          stops={offer.stops}
          via={offer.via}
        />
        {offer.trip === "return" && (
          <JourneyRow label="Return" journey={it?.inbound} fromCode={offer.to} toCode={offer.from} stops={offer.stops} via={offer.via} />
        )}
      </div>

      {!it && (
        <p className="mt-5 rounded-xl bg-mist px-4 py-3 text-sm text-muted">
          Exact flight times and numbers are available on request and confirmed with your quotation.
        </p>
      )}
    </section>
  );
}
