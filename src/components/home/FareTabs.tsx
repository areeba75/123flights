"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import FareRow from "./FareRow";
import type { FareCardData } from "@/lib/fare-card";
import { cn } from "@/lib/utils";

/**
 * Region tabs over compact fare rows. Arrow keys, Home and End move between tabs.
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
      <div role="tablist" aria-label="Fares by region" onKeyDown={onKey} className="-mx-1 mb-6 flex flex-wrap gap-2 px-1 pb-1">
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
              i === active ? "border-lime bg-lime text-navy" : "border-line bg-white text-navy hover:border-navy/40",
            )}
          >
            {g.region}
            <span className={cn("rounded-full px-1.5 text-xs tabular-nums", i === active ? "bg-white/40" : "bg-mist text-muted")}>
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
          className="mx-auto grid w-full gap-3 grid-cols-1"
        >
          {g.fares.map((f) => (
            <FareRow key={f.id} fare={f} />
          ))}
        </div>
      ))}
    </div>
  );
}
