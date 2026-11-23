import type { AirlineGuide } from "@/data/airline-guides";
import { formatDate } from "@/lib/format";
import { AccentRule } from "./AirlineHero";

/**
 * "At a glance": a short overview (unique per airline) beside compact fact rows. Only verified items
 * are in the data, so nothing here is a placeholder. No fleet sizes, destination counts or frequencies.
 */
export default function AirlineGlance({ airline }: { airline: AirlineGuide }) {
  const facts = [
    { label: "Airline code (IATA)", value: airline.iata },
    { label: "Main hub", value: `${airline.hub.airport} (${airline.hub.code})` },
    ...(airline.alliance ? [{ label: "Alliance", value: airline.alliance }] : []),
    ...(airline.loyalty ? [{ label: "Frequent flyer programme", value: airline.loyalty }] : []),
    ...airline.glance,
  ];

  return (
    <section aria-labelledby="glance-title" className="bg-mist py-14 sm:py-16">
      <div className="container-site grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            <AccentRule colours={airline.accent} /> At a glance
          </p>
          <h2 id="glance-title" className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl">
            {airline.name} in brief
          </h2>
          {airline.overview.map((p) => (
            <p key={p.slice(0, 24)} className="mt-4 text-base leading-7 text-muted">
              {p}
            </p>
          ))}
          <p className="mt-5 text-xs text-muted">Information checked {formatDate(airline.lastVerified)}. Airline details can change; we confirm them when we quote.</p>
        </div>

        <dl className="divide-y divide-line self-start rounded-3xl bg-white px-5 shadow-sm ring-1 ring-line sm:px-7">
          {facts.map((f) => (
            <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-sm font-medium text-muted">{f.label}</dt>
              <dd className="text-sm font-semibold text-navy">{f.value}</dd>
            </div>
          ))}
          <div className="grid gap-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
            <dt className="text-sm font-medium text-muted">UK airports</dt>
            <dd className="text-sm font-semibold text-navy">
              {airline.ukAirports.map((a) => `${a.city} (${a.code})${a.note ? `, ${a.note}` : ""}`).join(" · ")}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
