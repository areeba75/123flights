import Link from "next/link";
import { ArrowRight, Clock, Luggage, Plane, Route } from "lucide-react";
import type { Offer } from "@/data/offers";
import { routes } from "@/config/site";
import { airportByCode } from "@/lib/search";
import { cabinLabel, formatDate, formatDuration, formatGBP, formatMonth, stopsLabel, tripLabel } from "@/lib/format";

/** Boarding-pass style fare card. No hooks: renders on the server or inside client lists. */
export default function OfferCard({ offer }: { offer: Offer }) {
  const from = airportByCode(offer.from);
  const to = airportByCode(offer.to);
  const initials = offer.airline
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <article
      aria-label={`${offer.airline}, ${from?.city ?? offer.from} to ${to?.city ?? offer.to}, ${formatGBP(offer.priceGBP)} per person`}
      className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-xl md:grid-cols-[1fr_15rem]"
    >
      {/* Main ticket */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-3 font-semibold">
            {/* TODO: replace initials with licensed airline logos if the lead approves. */}
            <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-mist text-sm font-bold text-primary">
              {initials}
            </span>
            {offer.airline}
          </p>
          <p className="flex gap-2 text-xs font-semibold">
            <span className="rounded-full bg-mist px-3 py-1">{cabinLabel[offer.cabin]}</span>
            <span className="rounded-full bg-mist px-3 py-1">{tripLabel[offer.trip]}</span>
          </p>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div>
            <p className="font-display text-4xl leading-none">{offer.from}</p>
            <p className="mt-1 text-sm text-muted">{from?.city}</p>
          </div>
          <div aria-hidden className="flex flex-1 flex-col items-center gap-1 px-1">
            <span className="text-xs font-semibold text-muted">{stopsLabel(offer.stops, offer.via)}</span>
            <span className="flex w-full items-center gap-1">
              <span className="h-px flex-1 border-t border-dashed border-line" />
              <Plane size={18} className="text-primary" />
              <span className="h-px flex-1 border-t border-dashed border-line" />
            </span>
            <span className="text-xs text-muted">{formatDuration(offer.durationMins)}</span>
          </div>
          <div className="text-right">
            <p className="font-display text-4xl leading-none">{offer.to}</p>
            <p className="mt-1 text-sm text-muted">{to?.city}</p>
          </div>
        </div>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-sm text-muted">
          <li className="flex items-center gap-1.5">
            <Route size={15} aria-hidden /> {stopsLabel(offer.stops, offer.via)}
          </li>
          <li className="flex items-center gap-1.5">
            <Clock size={15} aria-hidden /> {formatDuration(offer.durationMins)} typical
          </li>
          <li className="flex items-center gap-1.5">
            <Luggage size={15} aria-hidden /> {offer.baggage}
          </li>
          <li>
            Seen for travel {formatMonth(offer.travelFrom)} – {formatMonth(offer.travelTo)}
          </li>
        </ul>
      </div>

      {/* Tear-off stub */}
      <div className="relative flex flex-col justify-between gap-4 border-t-2 border-dashed border-line bg-mist p-5 sm:p-6 md:border-l-2 md:border-t-0">
        <span aria-hidden className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-white md:-top-3" />
        <span aria-hidden className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-white md:-bottom-3 md:-left-3 md:right-auto md:top-auto" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Indicative fare</p>
          <p className="mt-1">
            <span className="font-display text-4xl">{formatGBP(offer.priceGBP)}</span>
          </p>
          <p className="text-sm">per person, {tripLabel[offer.trip].toLowerCase()}</p>
          <p className="mt-2 text-xs text-muted">Last checked {formatDate(offer.lastChecked)}</p>
        </div>
        <Link
          href={`${routes.quote}?offer=${offer.id}`}
          className="flex min-h-12 items-center justify-between rounded-lg bg-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
        >
          Request this fare
          <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </article>
  );
}
