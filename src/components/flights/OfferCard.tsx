import Link from "next/link";
import { ArrowRight, CalendarRange, Luggage, Plane } from "lucide-react";
import type { Offer } from "@/data/offers";
import { routes } from "@/config/site";
import { airportByCode } from "@/lib/search";
import { cabinLabel, formatDate, formatDuration, formatGBP, formatMonth, stopsLabel, tripLabel } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * Compact fare ROW for result lists (/flights, /flight-deals, /flights/results). Deliberately a
 * different layout from the homepage's grid cards. One scan line: airline · route · price · action.
 * Every price shows indicative, £, per person and last checked (CLAUDE.md rule 1). No hooks.
 * `tag` (e.g. "Lowest fare") is a factual label computed by the list, never a sales claim.
 */
export default function OfferCard({ offer, tag }: { offer: Offer; tag?: string }) {
  const from = airportByCode(offer.from);
  const to = airportByCode(offer.to);
  const via = offer.via ? (airportByCode(offer.via)?.city ?? offer.via) : undefined;
  const initials = offer.airline.split(" ").map((w) => w[0]).join("").slice(0, 2);
  const route = `${from?.city ?? offer.from} to ${to?.city ?? offer.to}`;
  const direct = offer.stops === 0;
  const pill = "inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-xs text-muted";

  return (
    <article
      aria-label={`${offer.airline}, ${route}, ${formatGBP(offer.priceGBP)} per person`}
      className={cn(
        "relative grid gap-4 rounded-2xl border bg-white p-4 transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-lg hover:shadow-navy/5 sm:p-5 md:grid-cols-[10rem_minmax(0,1fr)_auto] md:items-center md:gap-6 lg:grid-cols-[11rem_minmax(0,1fr)_auto]",
        tag ? "border-primary/40" : "border-line",
      )}
    >
      {tag && (
        <span className="absolute -top-2.5 left-4 rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-white shadow-sm">
          {tag}
        </span>
      )}

      {/* Airline */}
      <div className="flex items-center gap-3">
        {/* TODO: licensed airline logos if the lead approves. */}
        <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-soft font-display text-sm text-primary-strong ring-4 ring-accent-soft/40">
          {initials}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-navy">{offer.airline}</p>
          <p className="text-xs text-muted">
            {cabinLabel[offer.cabin]} · {tripLabel[offer.trip]}
          </p>
        </div>
      </div>

      {/* Route */}
      <div className="min-w-0">
        <div className="flex items-center gap-3 sm:gap-4">
          <p>
            <span className="block font-display text-2xl leading-none text-navy">{offer.from}</span>
            <span className="mt-1 block text-xs text-muted">{from?.city}</span>
          </p>
          <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
            <span className="text-xs font-semibold tabular-nums text-navy">{formatDuration(offer.durationMins)}</span>
            <span aria-hidden className="flex w-full items-center">
              <span className="size-2 rounded-full border-2 border-primary bg-white" />
              <span className="h-px flex-1 border-t border-dashed border-primary/40" />
              <Plane className="mx-1 size-4 fill-primary text-primary" />
              <span className="h-px flex-1 border-t border-dashed border-primary/40" />
              <span className="size-2 rounded-full bg-primary" />
            </span>
            <span
              className={cn(
                "max-w-full truncate rounded-full px-2 py-0.5 text-xs font-semibold",
                direct ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900",
              )}
            >
              {stopsLabel(offer.stops, via)}
            </span>
          </div>
          <p className="text-right">
            <span className="block font-display text-2xl leading-none text-navy">{offer.to}</span>
            <span className="mt-1 block text-xs text-muted">{to?.city}</span>
          </p>
        </div>
        <p className="mt-3 flex flex-wrap gap-2">
          <span className={pill}>
            <Luggage aria-hidden className="size-3.5 text-primary" /> {offer.baggage}
          </span>
          <span className={pill}>
            <CalendarRange aria-hidden className="size-3.5 text-primary" /> {formatMonth(offer.travelFrom)} – {formatMonth(offer.travelTo)}
          </span>
        </p>
      </div>

      {/* Price + actions */}
      <div className="flex items-center justify-between gap-4 border-t border-line pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0 lg:gap-6">
        <p className="text-xs leading-5 text-muted md:text-right">
          <span className="block font-display text-3xl tabular-nums leading-tight text-navy">{formatGBP(offer.priceGBP)}</span>
          <span className="block">per person, {tripLabel[offer.trip].toLowerCase()}</span>
          <span className="block">Indicative · checked {formatDate(offer.lastChecked)}</span>
        </p>
        <div className="flex shrink-0 flex-col items-stretch gap-1 text-center">
          <Link
            href={`/flights/${offer.id}`}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-bold text-white transition-colors hover:bg-primary-strong"
          >
            View details <ArrowRight aria-hidden className="size-4" />
            <span className="sr-only">: {offer.airline}, {route}</span>
          </Link>
          <Link
            href={`${routes.quote}?offer=${offer.id}`}
            className="inline-flex min-h-9 items-center justify-center text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            Request this fare<span className="sr-only">: {offer.airline}, {route}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
