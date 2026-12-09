import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import type { FareCardData } from "@/lib/fare-card";
import { offerPath } from "@/lib/offer-slug";
import { cn } from "@/lib/utils";

/**
 * Compact, photo-free fare card (homepage region tabs, Airline deals page, airline guides). Header: airline logo plate
 * (or the airline name when we have no logo file) beside the route, cities · stops and cabin · trip; then the fare as
 * the focal point, then the facts: indicative, per person, trip type, cabin, travel period (no last-checked date: client, 25 Nov 2026)
 * (CLAUDE.md rule 1). The whole card is clickable through the "View fare" link (::after overlay).
 */
export default function FareCard({ fare: f, className, as: Tag = "article" }: { fare: FareCardData; className?: string; as?: "article" | "li" }) {
  return (
    <Tag
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-b from-accent-soft via-accent-soft/40 to-white shadow-sm shadow-navy/5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-navy/5 has-[a:focus-visible]:border-primary motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      {/* Colour accent (4 Dec 2026, client: "give some colours"): brand gradient strip + pale cyan header tint. */}
      <span aria-hidden className="h-1 shrink-0 bg-gradient-to-r from-primary via-cyan to-green" />
      {/* Header (client layout, 25 Nov 2026): logo plate on the left; route, cities · stops, cabin · trip beside it. */}
      <div className="flex items-center gap-4 px-5 pt-5">
        <span className="flex h-16 w-24 shrink-0 items-center justify-center rounded-2xl bg-white px-2.5 shadow-sm shadow-navy/10 ring-1 ring-white">
          {f.logo ? (
            <Image
              src={f.logo.src}
              alt={f.airline}
              width={f.logo.width}
              height={f.logo.height}
              sizes="6rem"
              className="h-auto max-h-10 w-auto max-w-full object-contain"
            />
          ) : (
            <span className="text-center text-xs font-bold leading-tight text-navy">{f.airline}</span>
          )}
        </span>
        <div className="min-w-0">
          <p aria-hidden className="flex items-center gap-1.5 font-display text-xl leading-tight tracking-wide text-navy">
            {f.fromCode}
            <ArrowRight className="size-4 shrink-0 text-primary" />
            {f.toCode}
          </p>
          <h3 className="mt-0.5 text-sm font-semibold text-navy">
            {f.fromCity} to {f.toCity}
            <span className="font-normal text-muted"> · {f.stops}</span>
          </h3>
          <p className="mt-0.5 text-sm text-muted">
            {f.cabin} · {f.trip}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-1 items-end justify-between gap-4 border-t border-dashed border-primary/25 bg-white px-5 pb-5 pt-4">
        {f.price ? (
        <div>
          <p className="text-xs font-medium text-muted">From</p>
          <p className="font-display text-3xl tabular-nums leading-tight text-navy">
            {f.price}
            <span className="ml-1 font-sans text-xs font-medium tracking-normal text-muted">per person</span>
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
            <CalendarDays aria-hidden className="size-3.5 shrink-0" />
            Travel {f.travel}
          </p>
        </div>
        ) : (
          // No supplier-verified fare (5 Dec 2026 rule): same card, enquiry CTA in place of a price.
          <div>
            <p className="text-xs font-medium text-muted">Fares for your dates</p>
            <p className="font-display text-xl leading-tight text-navy">Get a personalised quote</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
              <CalendarDays aria-hidden className="size-3.5 shrink-0" />
              Free, no obligation
            </p>
          </div>
        )}
        <Link
          href={f.price ? offerPath(f) : f.quoteHref}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border-2 border-primary px-4 text-sm font-bold text-primary transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:bg-primary group-hover:text-white"
        >
          {f.price ? "View fare" : "Check fares"}
          <ArrowRight aria-hidden className="size-4" />
          <span className="sr-only">
            : {f.airline}, {f.fromCity} to {f.toCity}, {f.trip.toLowerCase()}
            {f.price ? `, ${f.price} per person` : ", for your dates"}
          </span>
        </Link>
      </div>
    </Tag>
  );
}
