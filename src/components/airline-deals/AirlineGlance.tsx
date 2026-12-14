import { MapPin, PlaneTakeoff } from "lucide-react";
import type { AirlineGuide } from "@/data/airline-guides";
import { AccentRule } from "./AirlineHero";

/**
 * Hub and departure airports are visible immediately. Airline-specific notes stay close by in a disclosure.
 */
export default function AirlineGlance({ airline }: { airline: AirlineGuide }) {
  const facts = [
    ...(airline.alliance ? [{ label: "Alliance", value: airline.alliance }] : []),
    ...(airline.loyalty ? [{ label: "Frequent flyer programme", value: airline.loyalty }] : []),
    ...airline.glance,
  ];

  return (
    <section aria-labelledby="glance-title" className="bg-mist py-14 sm:py-16">
      <div className="container-site">
        <AccentRule colours={airline.accent} />
        <h2 id="glance-title" className="mt-2 font-display text-3xl text-navy sm:text-4xl">{airline.name} in brief</h2>
        {airline.overview[0] && <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{airline.overview[0]}</p>}
        {facts.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {[{ label: "Airline code", value: airline.iata }, ...facts.slice(0, 3)].map((f) => (
              <li key={f.label} className="rounded-full bg-white px-3 py-1.5 text-sm text-muted ring-1 ring-line">
                {f.label}: <span className="font-semibold text-navy">{f.value}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="rounded-2xl bg-navy p-5 text-white sm:p-6">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <MapPin aria-hidden className="size-4 text-accent" /> Main hub
            </p>
            <p className="mt-2 font-display text-3xl">{airline.hub.code} <span className="text-xl">{airline.hub.city}</span></p>
            <p className="mt-1 text-sm text-white/85">{airline.hub.airport}</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <p className="flex items-center gap-2 text-sm font-semibold text-navy">
              <PlaneTakeoff aria-hidden className="size-4 text-primary" /> UK departure airports
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {airline.ukAirports.map((a) => (
                <li key={a.code} className="inline-flex flex-wrap items-baseline gap-x-2 rounded-lg bg-mist px-3 py-2 text-sm text-navy">
                  <span className="font-extrabold text-primary-strong">{a.code}</span>{a.city}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <details className="mt-4 rounded-2xl border border-line bg-white px-5">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold text-navy">Airline details</summary>
          <div className="space-y-3 border-t border-line py-4 text-sm leading-6 text-muted">
            <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div><dt>Airline code</dt><dd className="font-semibold text-navy">{airline.iata}</dd></div>
              {facts.map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd className="font-semibold text-navy">{f.value}</dd></div>
              ))}
            </dl>
            {airline.overview.slice(1).map((p) => <p key={p}>{p}</p>)}
            {airline.ukAirports.map((a) => a.note && <p key={a.code}>{a.code} · {a.note}</p>)}
          </div>
        </details>
      </div>
    </section>
  );
}
