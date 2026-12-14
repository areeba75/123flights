"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { Building2, Camera, Landmark, MapPin, Mountain, Plane, Trees, Waves } from "lucide-react";
import { africaDestinationHighlights } from "@/data/africa-landing";
import { cn } from "@/lib/utils";
import AfricaQuoteButton from "./AfricaQuoteButton";

const highlightIcons = { city: Building2, culture: Landmark, nature: Trees, coast: Waves, mountain: Mountain, wildlife: Camera };

export type DestinationHighlight = { label: string; icon: keyof typeof highlightIcons };
export type ExplorerAirport = {
  code: string;
  city: string;
  country: string;
  label: string;
  image?: string;
  highlights?: readonly DestinationHighlight[];
};

/**
 * "Explore Flights from Your UK Airport": pick a UK airport (pressed-button group), see popular African
 * destinations from it, and send that origin + destination to the quote form. Deliberately NO prices, times,
 * airlines, stopovers or "direct" claims: those depend on dates and are confirmed in the quote.
 */
export default function RouteExplorer({
  origins,
  destinations,
  formId,
  destinationFirst = false,
  destinationListLabel = "African destinations",
  showOriginCodes = true,
}: {
  origins: ExplorerAirport[];
  destinations: ExplorerAirport[];
  /** Landing-page form the buttons fill (default: the Africa page's). */
  formId?: string;
  destinationFirst?: boolean;
  destinationListLabel?: string;
  showOriginCodes?: boolean;
}) {
  const [from, setFrom] = useState(destinationFirst ? undefined : origins[0]);
  const labelId = useId();

  return (
    <div>
      <p id={labelId} className={cn("text-sm font-semibold text-navy", destinationFirst && "flex items-center gap-2 font-bold")}>
        {destinationFirst && <Plane aria-hidden className="size-4" />}
        {destinationFirst ? "UK departure airport (optional)" : "Your UK airport"}
      </p>
      <div role="group" aria-labelledby={labelId} className="mt-3 flex flex-wrap gap-2">
        {origins.map((o) => {
          const on = o.code === from?.code;
          return (
            <button
              key={o.code}
              type="button"
              aria-pressed={on}
              onClick={() => setFrom(destinationFirst && on ? undefined : o)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 text-sm font-bold transition-colors",
                on ? "border-primary bg-primary text-white" : "border-line bg-white text-navy hover:border-primary",
                destinationFirst && "min-h-10 border px-3 shadow-sm sm:px-4",
              )}
            >
              <span className={showOriginCodes ? "font-display tracking-wide" : "sr-only"}>{o.code}</span>
              <span className={on ? "text-white" : "text-muted"}>{o.city === "London" ? o.label.replace(/ \(\w{3}\)$/, "") : o.city}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {from ? `Departure airport set to ${from.label}` : "No departure airport selected"}
      </p>
      <ul aria-label={destinationFirst ? destinationListLabel : `Popular destinations from ${from?.city}`} className={cn("mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3", destinationFirst && "gap-4 lg:gap-5")}>
        {destinations.map((d) => {
          const highlights = destinationFirst ? d.highlights ?? africaDestinationHighlights[d.code] : undefined;
          return (
          <li key={d.code} className={cn("flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-5", destinationFirst && "group @container gap-0 overflow-hidden border-white/90 p-0 shadow-[0_5px_14px_rgba(9,40,68,.10)]")}>
            <div className={cn(destinationFirst && "relative isolate min-h-28 overflow-hidden bg-navy-deep px-4 pb-5 pt-4 text-white after:absolute after:-bottom-3 after:-left-4 after:h-5 after:w-[115%] after:-rotate-1 after:rounded-t-[50%] after:bg-white sm:px-5")}>
              {destinationFirst ? (
                <>
                  {d.image && <Image src={d.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="-z-20 object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />}
                  <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/90 via-navy-deep/55 to-transparent" />
                  <h3 className="flex items-center gap-1.5 font-display text-2xl leading-tight tracking-tight">
                    <MapPin aria-hidden className="size-4 shrink-0" /> {d.city}
                  </h3>
                  <p className="ml-5 mt-1 inline-flex rounded-full bg-warm-strong px-2.5 py-0.5 text-xs font-bold text-navy-deep">{d.country}</p>
                </>
              ) : (
                <>
                  <p aria-hidden className="flex items-center gap-2 font-display text-2xl leading-none text-navy">
                    {from?.code}
                    <Plane className="size-4 fill-primary text-primary" />
                    <span className="text-primary">{d.code}</span>
                  </p>
                  <p className="mt-2 font-semibold text-navy">{from?.city} to {d.city}</p>
                  <p className="text-sm text-muted">{d.country} · Check flights for your dates</p>
                </>
              )}
            </div>
            <div className={cn(
              destinationFirst ? "grid min-w-0 items-center gap-2.5 px-3 pb-3 pt-2" : "contents",
              highlights && "lg:@min-[26rem]:grid-cols-[minmax(0,1fr)_auto]",
            )}>
              {highlights && (
                <ul aria-label={`${d.city} highlights`} className="grid min-w-0 grid-cols-3 divide-x divide-line">
                  {highlights.map(({ label, icon }) => {
                    const Icon = highlightIcons[icon];
                    return (
                      <li key={label} className="flex min-w-0 flex-col items-center gap-1 px-1 text-center text-xs leading-4 font-medium text-navy xl:text-sm">
                        <Icon aria-hidden className="size-4 shrink-0 text-primary-strong" />
                        <span className="min-h-[2lh] wrap-anywhere text-pretty">{label}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
              <AfricaQuoteButton
                to={d.label}
                from={from?.label}
                label={destinationFirst ? "Request a quote" : "Request a personalised quote"}
                srLabel={from ? `${from.city} to ${d.city}` : `flights to ${d.city}`}
                variant={destinationFirst ? "solid" : "outline"}
                className={highlights ? "w-full whitespace-normal px-2.5 text-center text-xs shadow-sm [&>svg]:shrink-0" : "w-full"}
                formId={formId}
              />
            </div>
          </li>
          );
        })}
      </ul>
    </div>
  );
}
