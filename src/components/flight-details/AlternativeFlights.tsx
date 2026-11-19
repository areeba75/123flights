import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import type { Offer } from "@/data/offers";
import { cabinLabel, formatDuration, formatGBP, stopsLabel, tripLabel } from "@/lib/format";
import { airportByCode } from "@/lib/search";

/** Up to three other live fares to the same destination. Omitted entirely when there are none. */
export default function AlternativeFlights({ offers }: { offers: Offer[] }) {
  if (!offers.length) return null;
  return (
    <section aria-labelledby="alternatives-title">
      <h2 id="alternatives-title" className="font-display text-2xl text-navy sm:text-3xl">You might also consider</h2>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {offers.map((o) => {
          const fromCity = airportByCode(o.from)?.city ?? o.from;
          const toCity = airportByCode(o.to)?.city ?? o.to;
          return (
            <li key={o.id}>
              <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-white p-5 transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                <p className="text-sm font-semibold text-navy">{o.airline}</p>
                <p className="text-xs text-muted">
                  {cabinLabel[o.cabin]} · {tripLabel[o.trip]}
                </p>
                <p className="mt-4 flex items-center gap-2 font-display text-2xl text-navy">
                  {o.from}
                  <span aria-hidden className="flex flex-1 items-center gap-1">
                    <span className="h-px flex-1 bg-line" />
                    <Plane className="size-4 fill-primary text-primary" />
                    <span className="h-px flex-1 bg-line" />
                  </span>
                  {o.to}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {stopsLabel(o.stops, o.via ? (airportByCode(o.via)?.city ?? o.via) : undefined)} · {formatDuration(o.durationMins)} typical
                </p>
                <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
                  <p className="text-xs text-muted">
                    Indicative fare
                    <span className="block font-display text-2xl tabular-nums text-navy">{formatGBP(o.priceGBP)}</span>
                    per person
                  </p>
                  <Link
                    href={`/flights/${o.id}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-accent-soft px-4 text-sm font-bold text-primary-strong transition-colors after:absolute after:inset-0 after:rounded-3xl group-hover:bg-primary group-hover:text-white"
                  >
                    View details <ArrowRight aria-hidden className="size-4" />
                    <span className="sr-only">
                      : {o.airline}, {fromCity} to {toCity}, {formatGBP(o.priceGBP)} per person
                    </span>
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
