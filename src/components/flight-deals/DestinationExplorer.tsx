"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { routes } from "@/config/site";
import type { AirlineCardData, Market } from "@/data/airline-directory";
import { cn } from "@/lib/utils";
import AirlineMark from "./AirlineMark";

const MAX_ROWS = 6;

/**
 * "Where can we take you?": pick a destination market, see airlines our team can check for it.
 * Deliberately simple: one choice, instant result, one CTA. Not an availability engine, so the copy
 * never says an airline flies there directly ("airlines to explore", "we confirm routes when we quote").
 * Buttons use aria-pressed; the result panel is a polite live region.
 */
export default function DestinationExplorer({ markets, airlines }: { markets: Market[]; airlines: AirlineCardData[] }) {
  const uid = useId();
  const [id, setId] = useState(markets[0]?.id);
  const market = markets.find((m) => m.id === id) ?? markets[0];
  if (!market) return null;

  // Airlines based in the destination (e.g. Uganda Airlines for Uganda) first, then the directory order.
  const home = (a: AirlineCardData) => market.airports.some((p) => p.code === a.hub.code);
  const matches = airlines.filter((a) => a.markets.includes(market.id)).sort((a, b) => Number(home(b)) - Number(home(a)));
  const shown = matches.slice(0, MAX_ROWS);
  const more = matches.length - shown.length;
  const quoteHref = market.quoteTo ? `${routes.quote}?to=${market.quoteTo}` : routes.quote;
  const code = market.airports[0]?.code;

  return (
    <div className="grid gap-8">
      {/* Picker: a full-width row of destination tiles above the result, so no column is left with empty space. */}
      <div>
        <p id={`${uid}-label`} className="text-sm font-semibold text-white/80">
          Choose a destination
        </p>
        <div role="group" aria-labelledby={`${uid}-label`} className="mt-3 grid grid-cols-2 gap-2 min-[30rem]:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {markets.map((m) => {
            const on = m.id === market.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={on}
                aria-controls={`${uid}-panel`}
                onClick={() => setId(m.id)}
                className={cn(
                  "flex min-h-14 flex-col items-start justify-center rounded-xl border px-3.5 py-2 text-left transition-colors",
                  on ? "border-accent bg-white text-navy" : "border-white/15 bg-white/5 text-white hover:border-white/40 hover:bg-white/10",
                )}
              >
                <span className="text-sm font-bold">{m.label}</span>
                <span className={cn("text-xs", on ? "text-muted" : "text-white/65")}>
                  {m.airports.length ? m.airports.map((a) => a.code).join(" · ") : "Any airport"}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-5 flex gap-2.5 text-sm leading-6 text-white/75">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
          These are airlines worth exploring, not a live schedule. Our team confirms routes, connections and availability when we quote.
        </p>
      </div>

      {/* Result */}
      <div id={`${uid}-panel`} aria-live="polite" className="overflow-hidden rounded-3xl bg-white text-navy shadow-2xl shadow-black/30">
        <div className="lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="relative isolate flex min-h-36 items-end overflow-hidden bg-primary-strong px-6 pb-5 pt-10 sm:min-h-40 lg:min-h-full">
          {market.image && (
            <Image
              key={market.image.src}
              src={market.image.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 24rem, 100vw"
              className="-z-10 object-cover"
            />
          )}
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/40 to-transparent" />
          {code && (
            <span aria-hidden className="absolute -right-2 -top-6 -z-10 font-display text-[7rem] leading-none text-white/15 sm:text-[9rem]">
              {code}
            </span>
          )}
          <div className="text-white">
            <h3 className="font-display text-3xl leading-tight">{market.label}</h3>
            <p className="mt-1 text-sm text-white/85">
              {market.airports.length ? market.airports.map((a) => `${a.city} (${a.code})`).join(" · ") : market.line}
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {market.airports.length > 0 && <p className="text-sm leading-6 text-muted">{market.line}</p>}
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-primary">
            {matches.length} {matches.length === 1 ? "airline" : "airlines"} to explore
          </p>
          <ul className="mt-3 divide-y divide-line">
            {shown.map((a) => (
              <li key={a.slug} className="group relative flex items-center gap-4 py-3">
                <AirlineMark logo={a.logo} iata={a.iata} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{a.name}</p>
                  <p className="truncate text-xs text-muted">Hub: {a.hub.city} ({a.hub.code})</p>
                </div>
                <Link
                  href={a.guidePath}
                  className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-bold text-primary after:absolute after:inset-0 group-hover:text-primary-strong"
                >
                  Guide
                  <span className="sr-only">: {a.name} airline guide</span>
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </Link>
              </li>
            ))}
          </ul>
          {more > 0 && (
            <p className="mt-1 text-xs text-muted">
              And {more} more in the directory above, plus airlines we haven&apos;t listed.
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5">
            <Link
              href={quoteHref}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-strong"
            >
              Get a flight quote
              <span className="sr-only"> to {market.label}</span>
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <span className="text-xs text-muted">Free and no obligation</span>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
