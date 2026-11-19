"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Pre-formatted, serialisable fare for the homepage cards (formatting happens on the server). */
export type FareCardData = {
  id: string;
  fromCity: string;
  toCity: string;
  codes: string; // "LHR–LOS"
  airline: string;
  stops: string; // "Direct" / "1 stop via Istanbul"
  price: string; // "£548"
  terms: string; // "per person, return · checked 17 Nov 2026"
};

/**
 * Region tabs over compact fare cards (WAI-ARIA tabs: arrow keys / Home / End move between tabs).
 * Cards stay photo-free and calm; phones show three per region.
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
                "group relative flex flex-col rounded-2xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-navy/5",
                n >= 3 && "max-sm:hidden",
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl leading-tight text-navy">
                    {f.fromCity} <span className="text-muted">to</span> {f.toCity}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {f.airline} · {f.stops}
                  </p>
                </div>
                <span aria-hidden className="shrink-0 rounded-lg bg-mist px-2 py-1 font-display text-xs tracking-wider text-navy">
                  {f.codes}
                </span>
              </div>
              <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-4">
                <p className="text-xs leading-5 text-muted">
                  Indicative fare from
                  <span className="block font-display text-2xl tabular-nums leading-tight text-navy">{f.price}</span>
                  {f.terms}
                </p>
                <Link
                  href={`/flights/${f.id}`}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-primary transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                >
                  <ArrowUpRight aria-hidden className="size-5" />
                  <span className="sr-only">
                    View flight details: {f.airline}, {f.fromCity} to {f.toCity}, {f.price} per person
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
