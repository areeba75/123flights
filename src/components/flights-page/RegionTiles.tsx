"use client";

import Link from "next/link";
import { Building2, Castle, Globe2, Landmark, LayoutGrid, MountainSnow, TreePalm } from "lucide-react";
import type { Region } from "@/data/airports";
import { routes } from "@/config/site";

/** Event the fare list listens for (see FareList). Decouples the tiles from the list's state. */
export const REGION_EVENT = "fares:region";

const icons: Record<Region | "all", typeof Globe2> = {
  all: LayoutGrid,
  Africa: TreePalm,
  "Middle East": Landmark,
  "South Asia": Castle,
  Americas: Building2,
  "Asia Pacific": MountainSnow,
};

const tile =
  "group flex h-full min-h-28 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-white px-3 py-4 text-center transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-navy/5";

/**
 * Region quick-filters under the hero. Clicking one filters the "All fares" list below and scrolls
 * to it. "Rest of the world" has no checked fares, so it opens a quote instead.
 */
export default function RegionTiles({ items }: { items: { region: Region | "all"; label: string; from?: string }[] }) {
  const pick = (region: Region | "all") => {
    window.dispatchEvent(new CustomEvent(REGION_EVENT, { detail: region }));
    document.getElementById("all-fares")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <nav aria-label="Browse fares by region">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {items.map(({ region, label, from }) => {
          const Icon = icons[region];
          return (
            <li key={region}>
              <button type="button" onClick={() => pick(region)} className={tile}>
                <Icon aria-hidden className="size-7 text-primary transition-transform group-hover:scale-110" strokeWidth={1.5} />
                <span className="text-sm font-semibold text-navy">{label}</span>
                {from && <span className="text-xs tabular-nums text-muted">from {from}</span>}
              </button>
            </li>
          );
        })}
        <li>
          <Link href={routes.quote} className={tile}>
            <Globe2 aria-hidden className="size-7 text-primary transition-transform group-hover:scale-110" strokeWidth={1.5} />
            <span className="text-sm font-semibold text-navy">Rest of the world</span>
            <span className="text-xs text-muted">Ask for a quote</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
