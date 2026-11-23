"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Plane } from "lucide-react";
import { cn } from "@/lib/utils";

/** Pre-formatted, serialisable fare for the homepage cards (formatting happens on the server). */
export type FareCardData = {
  id: string;
  fromCity: string;
  toCity: string;
  fromCode: string;
  toCode: string;
  airline: string;
  stops: string; // "Direct" / "1 stop via Istanbul"
  trip: string; // "Return" / "One way"
  travel: string; // "Jan – Mar 2027"
  price: string; // "£548"
  checked: string; // "17 Nov 2026"
};

/**
 * Region tabs over compact fare cards (WAI-ARIA tabs: arrow keys / Home / End move between tabs).
 * Cards stay photo-free and calm, styled like an agency offer: route on top, the fare as the focal
 * point, then the facts (indicative, per person, trip type, last checked). Phones show three per region.
 */
export default function FareTabs({ groups }: { groups: { region: string; fares: FareCardData[] }[] }) {
  const uid = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const last = groups.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Fares by region" onKeyDown={onKey} className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {groups.map((g, i) => (
          <button
            key={g.region}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${uid}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors",
              i === active ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy/40",
            )}
          >
            {g.region}
            <span className={cn("rounded-full px-1.5 text-xs tabular-nums", i === active ? "bg-white/15" : "bg-mist text-muted")}>
              {g.fares.length}
            </span>
          </button>
        ))}
      </div>

      {groups.map((g, i) => (
        <div
          key={g.region}
          role="tabpanel"
          id={`${uid}-panel-${i}`}
          aria-labelledby={`${uid}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {g.fares.map((f, n) => (
            <article
              key={f.id}
              className={cn(
                "group relative flex flex-col rounded-2xl border border-line bg-white transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-navy/5 has-[a:focus-visible]:border-primary motion-reduce:hover:translate-y-0",
                n >= 3 && "max-sm:hidden",
              )}
            >
              {/* Route: codes as the visual anchor, city names as the heading. */}
              <div className="flex items-center justify-between gap-3 px-5 pt-5">
                <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-bold text-primary-strong">{f.trip}</span>
                <span className="truncate text-xs font-medium text-muted">{f.airline}</span>
              </div>
              <div aria-hidden className="mt-4 flex items-center gap-3 px-5 font-display text-2xl tracking-wide text-navy">
                {f.fromCode}
                <span className="relative h-px flex-1 border-t border-dashed border-navy/25">
                  <Plane className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rotate-45 fill-primary text-primary" />
                </span>
                {f.toCode}
              </div>
              <h3 className="mt-1 px-5 text-sm font-semibold text-navy">
                {f.fromCity} to {f.toCity}
                <span className="font-normal text-muted"> · {f.stops}</span>
              </h3>

              <div className="mt-5 flex flex-1 items-end justify-between gap-4 border-t border-dashed border-line px-5 pb-5 pt-4">
                <div>
                  <p className="text-xs font-medium text-muted">Indicative fare from</p>
                  <p className="font-display text-3xl tabular-nums leading-tight text-navy">
                    {f.price}
                    <span className="ml-1 font-sans text-xs font-medium tracking-normal text-muted">per person</span>
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                    <CalendarDays aria-hidden className="size-3.5 shrink-0" />
                    Travel {f.travel}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">Last checked {f.checked}</p>
                </div>
                <Link
                  href={`/flights/${f.id}`}
                  className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border-2 border-primary px-4 text-sm font-bold text-primary transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:bg-primary group-hover:text-white"
                >
                  View fare
                  <ArrowRight aria-hidden className="size-4" />
                  <span className="sr-only">
                    : {f.airline}, {f.fromCity} to {f.toCity}, {f.trip.toLowerCase()}, {f.price} per person
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      ))}
    </div>
  );
}
