"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import FareCard from "@/components/flights/FareCard";
import type { FareCardData } from "@/lib/fare-card";
import { cn } from "@/lib/utils";

/**
 * Region tabs over compact fare cards (WAI-ARIA tabs: arrow keys / Home / End move between tabs).
 * Cards stay photo-free and calm, styled like an agency offer: route on top, the fare as the focal
 * point, then the facts (from price, per person, trip type; no checked date). Phones show three per region.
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
            <FareCard key={f.id} fare={f} className={cn(n >= 3 && "max-sm:hidden")} />
          ))}
        </div>
      ))}
    </div>
  );
}
