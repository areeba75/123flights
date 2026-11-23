"use client";

import { useDeferredValue, useId, useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { routes } from "@/config/site";
import { airlineCategories, type AirlineCardData, type AirlineCategory } from "@/data/airline-directory";
import { cn } from "@/lib/utils";
import AirlineCard from "./AirlineCard";

const INITIAL = 6;

/**
 * Searchable, filterable airline directory. Search and category work together; results update
 * instantly on the client (no network). Every card is in the server HTML; "Show all" only reveals
 * the rest. Counts are announced politely to screen readers.
 */
export default function AirlineDirectory({ airlines }: { airlines: AirlineCardData[] }) {
  const uid = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<AirlineCategory | "all">("all");
  const [expanded, setExpanded] = useState(false);
  const q = useDeferredValue(query.trim().toLowerCase());

  const counts = useMemo(
    () =>
      Object.fromEntries(
        airlineCategories.map((c) => [c.id, c.id === "all" ? airlines.length : airlines.filter((a) => a.categories.includes(c.id as AirlineCategory)).length]),
      ),
    [airlines],
  );

  const matches = useMemo(
    () =>
      airlines.filter(
        (a) => (category === "all" || a.categories.includes(category)) && (!q || q.split(/\s+/).every((w) => a.keywords.includes(w))),
      ),
    [airlines, category, q],
  );
  const matchSet = new Set(matches.map((a) => a.slug));
  const limited = !expanded && matches.length > INITIAL;
  const visible = new Set(matches.slice(0, limited ? INITIAL : undefined).map((a) => a.slug));
  const filtered = category !== "all" || q !== "";
  const categoryLabel = airlineCategories.find((c) => c.id === category)?.label;

  const reset = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <div>
      <div className="rounded-3xl border border-line bg-mist/60 p-4 sm:p-5">
        {/* Category filters: one scrollable row on phones. */}
        <div
          role="group"
          aria-label="Filter airlines by category"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {airlineCategories.map((c) => {
            const on = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setCategory(c.id)}
                className={cn(
                  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
                  on ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy/40",
                )}
              >
                {c.label}
                <span className={cn("rounded-full px-1.5 text-xs tabular-nums", on ? "bg-white/15" : "bg-mist text-muted")}>{counts[c.id]}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex flex-col gap-3 border-t border-line pt-4 md:flex-row md:items-center md:gap-6">
          {/* Search */}
          <div className="relative md:w-80">
            <label htmlFor={`${uid}-q`} className="sr-only">
              Search airlines
            </label>
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              id={`${uid}-q`}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search airlines..."
              autoComplete="off"
              enterKeyHint="search"
              aria-describedby={`${uid}-hint`}
              className="h-12 w-full rounded-full border border-line bg-white pl-12 pr-12 text-base text-navy shadow-sm outline-none transition-colors placeholder:text-muted hover:border-navy/30 focus-visible:border-primary [&::-webkit-search-cancel-button]:hidden"
            />
            <span id={`${uid}-hint`} className="sr-only">
              Search by airline name, airline code, hub city or destination.
            </span>
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-1.5 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-mist hover:text-navy"
              >
                <X aria-hidden className="size-4" />
                <span className="sr-only">Clear search</span>
              </button>
            )}
          </div>
        <div className="flex min-h-11 flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p role="status" aria-live="polite" className="text-sm text-muted">
            {matches.length === 0 ? (
              "No airlines found"
            ) : (
              <>
                Showing <strong className="font-semibold text-navy">{limited ? INITIAL : matches.length}</strong> of{" "}
                <strong className="font-semibold text-navy">{matches.length}</strong> {matches.length === 1 ? "airline" : "airlines"}
                {category !== "all" && <> in {categoryLabel}</>}
                {q && <> matching &ldquo;{query.trim()}&rdquo;</>}
              </>
            )}
          </p>
          {filtered && (
            <button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-strong">
              <X aria-hidden className="size-4" /> Clear filters
            </button>
          )}
        </div>
        </div>
      </div>

      {matches.length > 0 ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {airlines.map((a) => (
            <AirlineCard key={a.slug} airline={a} hidden={!matchSet.has(a.slug) || !visible.has(a.slug)} />
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-navy/20 bg-mist px-6 py-10 text-center">
          <p className="font-display text-xl text-navy">No airlines match your search</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            Try another name, an airline code such as &ldquo;EK&rdquo;, or a destination such as &ldquo;Nigeria&rdquo;. We can quote many airlines that
            aren&apos;t listed here.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-11 items-center rounded-full border-2 border-primary bg-white px-5 text-sm font-bold text-primary hover:bg-accent-soft"
            >
              Show all airlines
            </button>
            <Link href={routes.quote} className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-bold text-white hover:bg-primary-strong">
              Get a flight quote
            </Link>
          </div>
        </div>
      )}

      {limited && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary bg-white px-6 text-sm font-bold text-primary transition-colors hover:bg-accent-soft"
          >
            Show all {matches.length} airlines
          </button>
        </div>
      )}
    </div>
  );
}
