import { AlertTriangle, Clock, Moon, Plane, Repeat } from "lucide-react";
import type { Journey, Offer, Segment } from "@/data/offers";
import { airportByCode } from "@/lib/search";
import { cabinLabel, formatDayDate, formatDuration, formatTime, stopsLabel } from "@/lib/format";
import { summariseJourney, type Layover } from "@/lib/itinerary";

const place = (code: string) => {
  const a = airportByCode(code);
  if (!a) return { title: code, sub: "" };
  const name = a.name && a.name !== a.city ? a.name : "";
  return { title: `${a.city} (${code})`, sub: [name, a.country].filter(Boolean).join(", ") };
};

function Stop({ time, code, terminal, kind }: { time?: string; code: string; terminal?: string; kind: "depart" | "arrive" }) {
  const p = place(code);
  return (
    <div className="relative pl-8">
      <span aria-hidden className="absolute left-0 top-1.5 size-3.5 rounded-full border-[3px] border-primary bg-white" />
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <span className="font-display text-lg tabular-nums text-navy">{time ? formatTime(time) : "—"}</span>
        <span className="font-semibold text-navy">{p.title}</span>
      </p>
      <p className="text-sm text-muted">
        {time ? `${kind === "depart" ? "Departs" : "Arrives"} ${formatDayDate(time)}` : "Time on request"}
        {p.sub && ` · ${p.sub}`}
        {terminal && ` · Terminal ${terminal}`}
      </p>
    </div>
  );
}

function SegmentBlock({ seg, cabin }: { seg: Segment; cabin: string }) {
  const facts = [seg.airline, seg.flightNo, seg.aircraft, cabin, seg.durationMins != null ? formatDuration(seg.durationMins) : undefined].filter(Boolean);
  return (
    <li className="relative">
      {/* Dotted rail between departure and arrival nodes */}
      <span aria-hidden className="absolute bottom-3 left-[0.4rem] top-5 border-l-2 border-dotted border-primary/40" />
      <Stop kind="depart" time={seg.depart} code={seg.from} terminal={seg.departTerminal} />
      <div className="my-3 ml-8 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-mist px-3.5 py-2.5 text-sm text-navy">
        <Plane aria-hidden className="size-4 shrink-0 text-primary" />
        {facts.map((f, i) => (
          <span key={i} className={i === 0 ? "font-semibold" : "text-muted"}>
            {f}
          </span>
        ))}
      </div>
      <Stop kind="arrive" time={seg.arrive} code={seg.to} terminal={seg.arriveTerminal} />
    </li>
  );
}

function LayoverBlock({ l, selfTransfer }: { l: Layover; selfTransfer: boolean }) {
  const p = place(l.airport);
  return (
    <li className="ml-8 rounded-2xl border border-dashed border-primary/30 bg-accent-soft/40 px-4 py-3 text-sm">
      <p className="flex items-center gap-2 font-semibold text-navy">
        <Clock aria-hidden className="size-4 text-primary" />
        {l.mins != null ? `${formatDuration(l.mins)} connection` : "Connection"} in {p.title}
      </p>
      <ul className="mt-1.5 space-y-1 text-muted">
        {l.overnight && (
          <li className="flex items-center gap-2">
            <Moon aria-hidden className="size-4 shrink-0 text-navy" />
            <span><strong className="text-navy">Overnight connection.</strong> Ask us about a hotel or lounge.</span>
          </li>
        )}
        {l.terminalChange && (
          <li className="flex items-center gap-2">
            <Repeat aria-hidden className="size-4 shrink-0 text-navy" />
            Terminal change: {l.terminalChange.from} to {l.terminalChange.to}
          </li>
        )}
        {selfTransfer && (
          <li className="flex items-start gap-2">
            <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0 text-navy" />
            <span>
              <strong className="text-navy">Self-transfer on separate tickets.</strong> You may need to collect and re-check your
              bags, and a missed connection may not be protected.
            </span>
          </li>
        )}
      </ul>
    </li>
  );
}

function JourneyTimeline({ title, journey, cabin }: { title: string; journey: Journey; cabin: string }) {
  const s = summariseJourney(journey);
  return (
    <div>
      <h3 className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line pb-3">
        <span className="font-display text-lg text-navy">
          {title}
          {s.depart && <span className="ml-2 text-sm font-normal text-muted">{formatDayDate(s.depart)}</span>}
        </span>
        <span className="text-sm text-muted">
          {s.totalMins != null && `${formatDuration(s.totalMins)} total · `}
          {stopsLabel(s.stops)}
        </span>
      </h3>
      <ol className="mt-5 space-y-4">
        {journey.segments.map((seg, i) => (
          <SegmentGroup key={`${seg.from}-${seg.to}-${i}`} seg={seg} cabin={cabin} layover={i > 0 ? s.layovers[i - 1] : undefined} selfTransfer={s.selfTransfer} />
        ))}
      </ol>
    </div>
  );
}

function SegmentGroup({ seg, cabin, layover, selfTransfer }: { seg: Segment; cabin: string; layover?: Layover; selfTransfer: boolean }) {
  return (
    <>
      {layover && <LayoverBlock l={layover} selfTransfer={selfTransfer} />}
      <SegmentBlock seg={seg} cabin={cabin} />
    </>
  );
}

/** Vertical itinerary for each direction. Without segment data, an honest "on request" state. */
export default function Itinerary({ offer }: { offer: Offer }) {
  const it = offer.itinerary;
  const cabin = cabinLabel[offer.cabin];
  return (
    <section aria-labelledby="itinerary-title" className="rounded-3xl border border-line bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="itinerary-title" className="font-display text-2xl text-navy">Itinerary</h2>
        {it && <p className="text-xs text-muted">All times are local to each airport.</p>}
      </div>

      {it ? (
        <div className="mt-6 space-y-10">
          <JourneyTimeline title="Outbound" journey={it.outbound} cabin={cabin} />
          {it.inbound && <JourneyTimeline title="Return" journey={it.inbound} cabin={cabin} />}
          {offer.trip === "return" && !it.inbound && (
            <p className="rounded-xl bg-mist px-4 py-3 text-sm text-muted">Return flight times are available on request.</p>
          )}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl bg-mist p-5 text-sm">
          <p className="font-semibold text-navy">Timing available on request</p>
          <p className="mt-1 text-muted">
            {offer.fareShown && offer.durationMins != null ? (
              <>
                This fare was seen as {stopsLabel(offer.stops, offer.via ? (airportByCode(offer.via)?.city ?? offer.via) : undefined).toLowerCase()}
                {", "}with a typical outbound journey of about {formatDuration(offer.durationMins)}.{" "}
              </>
            ) : null}
            Exact times, flight numbers and connections depend on your dates and are confirmed with your quotation.
          </p>
        </div>
      )}
    </section>
  );
}
