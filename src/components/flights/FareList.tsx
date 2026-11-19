"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { regionOf, regions, type Region } from "@/data/airports";
import type { Offer } from "@/data/offers";
import { formatGBP } from "@/lib/format";
import { airportByCode } from "@/lib/search";
import { cn } from "@/lib/utils";
import OfferCard from "./OfferCard";

type Sort = "price" | "duration" | "stops";

const sorts: { key: Sort; label: string; fn: (a: Offer, b: Offer) => number }[] = [
  { key: "price", label: "Cheapest", fn: (a, b) => a.priceGBP - b.priceGBP },
  { key: "duration", label: "Fastest", fn: (a, b) => a.durationMins - b.durationMins },
  { key: "stops", label: "Fewest stops", fn: (a, b) => a.stops - b.stops || a.priceGBP - b.priceGBP },
];

const regionOfOffer = (o: Offer) => regionOf(airportByCode(o.to));
const cityOf = (code: string) => airportByCode(code)?.city ?? code;

/** Segmented control (pressed-button semantics). */
function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string;
  value: T;
  options: { key: T; label: string }[];
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("inline-flex rounded-xl bg-mist p-1", className)}>
      {options.map((o) => (
        <button
          key={o.key}
          type="button"
          aria-pressed={value === o.key}
          onClick={() => onChange(o.key)}
          className={cn(
            "min-h-10 flex-1 whitespace-nowrap rounded-lg px-3.5 text-sm font-semibold transition-colors",
            value === o.key ? "bg-white text-navy shadow-sm" : "text-muted hover:text-navy",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Results list: region navigation + destination / stops filters, a sort toggle, and compact fare rows.
 * - `layout="sidebar"` (default): sticky filter panel on the left from lg up (/flights, /flight-deals).
 * - `layout="inline"`: filters above the list (pages that already have a sidebar, e.g. results).
 * Client-side only over offers fetched on the server: instant filtering, no network (good INP).
 */
export default function FareList({
  offers,
  destinationFilter = false,
  layout = "sidebar",
  emptyMessage = "No fares match these filters.",
}: {
  offers: Offer[];
  destinationFilter?: boolean;
  layout?: "sidebar" | "inline";
  emptyMessage?: string;
}) {
  const uid = useId();
  const [sort, setSort] = useState<Sort>("price");
  const [stops, setStops] = useState<"any" | "direct">("any");
  const [region, setRegion] = useState<Region | "all">("all");
  const [destination, setDestination] = useState<string>("all");

  const regionStats = useMemo(
    () =>
      regions
        .map((r) => {
          const list = offers.filter((o) => regionOfOffer(o) === r);
          return { key: r, label: r, count: list.length, from: list.length ? Math.min(...list.map((o) => o.priceGBP)) : 0 };
        })
        .filter((r) => r.count > 0),
    [offers],
  );
  const showRegions = destinationFilter && regionStats.length > 1;
  const regionItems: { key: Region | "all"; label: string; count: number; from: number }[] = [
    { key: "all", label: "All regions", count: offers.length, from: offers.length ? Math.min(...offers.map((o) => o.priceGBP)) : 0 },
    ...regionStats,
  ];

  const inRegion = useMemo(() => offers.filter((o) => region === "all" || regionOfOffer(o) === region), [offers, region]);
  const destinations = useMemo(
    () => [...new Set(inRegion.map((o) => o.to))].sort((a, b) => cityOf(a).localeCompare(cityOf(b))),
    [inRegion],
  );

  const visible = useMemo(
    () =>
      inRegion
        .filter((o) => (stops === "direct" ? o.stops === 0 : true))
        .filter((o) => (destination === "all" ? true : o.to === destination))
        .sort(sorts.find((s) => s.key === sort)!.fn),
    [inRegion, stops, destination, sort],
  );
  // Factual label: the cheapest fare in the list currently shown.
  const lowest = visible.length > 1 ? Math.min(...visible.map((o) => o.priceGBP)) : undefined;

  const pickRegion = (r: Region | "all") => {
    setRegion(r);
    setDestination("all");
  };

  // Region tiles elsewhere on the page (Flights page) can preset the region via a window event.
  useEffect(() => {
    const onRegion = (e: Event) => {
      const r = (e as CustomEvent<Region | "all">).detail;
      setRegion(r);
      setDestination("all");
    };
    window.addEventListener("fares:region", onRegion);
    return () => window.removeEventListener("fares:region", onRegion);
  }, []);
  const clearAll = () => {
    pickRegion("all");
    setStops("any");
  };

  const active = [
    region !== "all" && { key: "region", label: region, clear: () => pickRegion("all") },
    destination !== "all" && { key: "dest", label: cityOf(destination), clear: () => setDestination("all") },
    stops === "direct" && { key: "stops", label: "Direct only", clear: () => setStops("any") },
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  const fieldLabel = "mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-muted";

  const destinationSelect = destinationFilter && destinations.length > 1 && (
    <div>
      <label htmlFor={`${uid}-dest`} className={fieldLabel}>Destination</label>
      <select
        id={`${uid}-dest`}
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        className="min-h-11 w-full rounded-xl border border-line bg-white px-3 text-sm font-semibold text-navy"
      >
        <option value="all">All destinations</option>
        {destinations.map((c) => (
          <option key={c} value={c}>{cityOf(c)}</option>
        ))}
      </select>
    </div>
  );

  const stopsControl = (
    <div>
      <p className={fieldLabel}>Stops</p>
      <Segmented
        label="Stops"
        value={stops}
        onChange={setStops}
        options={[{ key: "any", label: "Any" }, { key: "direct", label: "Direct only" }]}
        className="flex w-full"
      />
    </div>
  );

  // Desktop sidebar: one calm panel. Active region = light-blue fill + left accent bar.
  const regionList = showRegions && (
    <nav aria-label="Regions">
      <p className={cn(fieldLabel, "px-2")}>Regions</p>
      <ul className="grid gap-0.5">
        {regionItems.map((r) => {
          const on = region === r.key;
          return (
            <li key={r.key}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => pickRegion(r.key)}
                className={cn(
                  "relative flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-3 text-left text-sm transition-colors",
                  on ? "bg-accent-soft font-semibold text-primary-strong" : "text-navy hover:bg-mist",
                )}
              >
                {on && <span aria-hidden className="absolute inset-y-2.5 left-0 w-1 rounded-full bg-primary" />}
                <span>
                  {r.label} <span className={cn("text-xs font-normal", on ? "text-primary-strong/70" : "text-muted")}>{r.count}</span>
                </span>
                <span className="text-xs tabular-nums text-muted">from {formatGBP(r.from)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  // Phones (and inline layout): regions as a swipeable chip row.
  const regionChips = showRegions && (
    <ul aria-label="Regions" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {regionItems.map((r) => (
        <li key={r.key} className="shrink-0">
          <button
            type="button"
            aria-pressed={region === r.key}
            onClick={() => pickRegion(r.key)}
            className={cn(
              "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors",
              region === r.key ? "border-primary bg-accent-soft text-primary-strong" : "border-line bg-white text-navy hover:border-navy/40",
            )}
          >
            {r.label} <span className="text-xs font-normal text-muted">{r.count}</span>
          </button>
        </li>
      ))}
    </ul>
  );

  const toolbar = (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <p aria-live="polite" className="mr-1 text-sm text-muted">
          <strong className="font-display text-base text-navy">{visible.length}</strong> {visible.length === 1 ? "fare" : "fares"}
        </p>
        {active.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={f.clear}
            className="inline-flex min-h-9 items-center gap-1 rounded-full bg-navy px-3 text-xs font-semibold text-white"
          >
            {f.label} <X aria-hidden className="size-3.5" />
            <span className="sr-only">(remove filter)</span>
          </button>
        ))}
        {active.length > 1 && (
          <button type="button" onClick={clearAll} className="min-h-9 px-1 text-xs font-semibold text-primary underline-offset-4 hover:underline">
            Clear all
          </button>
        )}
      </div>
      <Segmented label="Sort fares" value={sort} onChange={setSort} options={sorts} className="self-start sm:self-auto" />
    </div>
  );

  const list = visible.length ? (
    <ul className="grid gap-4 pt-1">
      {/* initial={false}: rows render visible on first paint; only filter changes animate. */}
      <AnimatePresence initial={false}>
        {visible.map((offer) => (
          <m.li
            key={offer.id}
            layout="position"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <OfferCard offer={offer} tag={lowest != null && offer.priceGBP === lowest ? "Lowest fare" : undefined} />
          </m.li>
        ))}
      </AnimatePresence>
    </ul>
  ) : (
    <div className="rounded-2xl border border-dashed border-line bg-white p-8 text-center">
      <p className="text-muted">{emptyMessage}</p>
      <button type="button" onClick={clearAll} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary">
        Clear filters
      </button>
    </div>
  );

  if (layout === "inline") {
    return (
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
        {regionChips}
        <div className="grid gap-3 sm:grid-cols-2">
          {destinationSelect}
          {stopsControl}
        </div>
        <div>
          {toolbar}
          {list}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start lg:gap-8">
      <aside aria-label="Filter fares" className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 lg:sticky lg:top-24">
        <div className="lg:hidden">{regionChips}</div>
        <details className="group rounded-2xl border border-line bg-white lg:hidden">
          <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 px-4 text-sm font-semibold text-navy [&::-webkit-details-marker]:hidden">
            <SlidersHorizontal aria-hidden className="size-4 text-primary" /> Filters
          </summary>
          <div className="grid gap-4 px-4 pb-4">
            {destinationSelect}
            {stopsControl}
          </div>
        </details>
        <div className="hidden gap-5 rounded-2xl border border-line bg-white p-3 lg:grid">
          {regionList}
          <div className="grid gap-5 border-t border-line px-2 pb-2 pt-5">
            {destinationSelect}
            {stopsControl}
          </div>
        </div>
      </aside>
      <div className="min-w-0">
        {toolbar}
        {list}
      </div>
    </div>
  );
}
