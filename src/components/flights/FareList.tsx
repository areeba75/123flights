"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import type { Offer } from "@/data/offers";
import { airportByCode } from "@/lib/search";
import { cn } from "@/lib/utils";
import OfferCard from "./OfferCard";

type Sort = "price" | "duration" | "stops";

const sortFns: Record<Sort, (a: Offer, b: Offer) => number> = {
  price: (a, b) => a.priceGBP - b.priceGBP,
  duration: (a, b) => a.durationMins - b.durationMins,
  stops: (a, b) => a.stops - b.stops || a.priceGBP - b.priceGBP,
};

const chip =
  "inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors";

/**
 * Client-side sort and filter over offers already fetched on the server.
 * No network calls; filtering is instant (good INP).
 */
export default function FareList({
  offers,
  destinationFilter = false,
  emptyMessage = "No fares match these filters.",
}: {
  offers: Offer[];
  destinationFilter?: boolean;
  emptyMessage?: string;
}) {
  const sortId = useId();
  const [sort, setSort] = useState<Sort>("price");
  const [directOnly, setDirectOnly] = useState(false);
  const [destination, setDestination] = useState<string>("all");

  const destinations = useMemo(() => [...new Set(offers.map((o) => o.to))], [offers]);

  const visible = useMemo(
    () =>
      offers
        .filter((o) => (directOnly ? o.stops === 0 : true))
        .filter((o) => (destination === "all" ? true : o.to === destination))
        .sort(sortFns[sort]),
    [offers, directOnly, destination, sort],
  );

  return (
    <div>
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter fares">
          {destinationFilter && destinations.length > 1 && (
            <>
              <button
                type="button"
                aria-pressed={destination === "all"}
                onClick={() => setDestination("all")}
                className={cn(chip, destination === "all" ? "border-navy bg-navy text-white" : "border-line bg-white hover:border-navy")}
              >
                All destinations
              </button>
              {destinations.map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={destination === code}
                  onClick={() => setDestination(code)}
                  className={cn(chip, destination === code ? "border-navy bg-navy text-white" : "border-line bg-white hover:border-navy")}
                >
                  {airportByCode(code)?.city ?? code}
                </button>
              ))}
            </>
          )}
          <button
            type="button"
            aria-pressed={directOnly}
            onClick={() => setDirectOnly((v) => !v)}
            className={cn(chip, directOnly ? "border-primary bg-primary text-white" : "border-line bg-white hover:border-navy")}
          >
            Direct only
          </button>
        </div>

        <div className="flex items-center gap-3">
          <p aria-live="polite" className="text-sm text-muted">
            {visible.length} {visible.length === 1 ? "fare" : "fares"}
          </p>
          <label htmlFor={sortId} className="text-sm font-semibold">
            Sort by
          </label>
          <select
            id={sortId}
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="min-h-11 rounded-lg border border-line bg-white px-3 text-sm font-semibold"
          >
            <option value="price">Lowest price</option>
            <option value="duration">Shortest journey</option>
            <option value="stops">Fewest stops</option>
          </select>
        </div>
      </div>

      {visible.length ? (
        <ul className="grid gap-4">
          {/* initial={false}: cards render visible on first paint; only filter changes animate. */}
          <AnimatePresence initial={false}>
            {visible.map((offer) => (
              <m.li
                key={offer.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <OfferCard offer={offer} />
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <p className="rounded-2xl border border-dashed border-line bg-white p-8 text-center text-muted">{emptyMessage}</p>
      )}
    </div>
  );
}
