import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Plane } from "lucide-react";
import type { FareCardData } from "@/lib/fare-card";
import { cn } from "@/lib/utils";

/**
 * Compact, photo-free fare card (homepage region tabs, Airline deals page). Trip type + airline logo (or the airline name when we have no logo file) on top, then the route, the fare as
 * the focal point, then the facts: indicative, per person, trip type, cabin, travel period, last checked
 * (CLAUDE.md rule 1). The whole card is clickable through the "View fare" link (::after overlay).
 */
export default function FareCard({ fare: f, className, as: Tag = "article" }: { fare: FareCardData; className?: string; as?: "article" | "li" }) {
  return (
    <Tag
      className={cn(
        "group relative flex flex-col rounded-2xl border border-line bg-white transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-navy/5 has-[a:focus-visible]:border-primary motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <div className="flex min-h-14 items-center justify-between gap-3 px-5 pt-5">
        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-bold text-primary-strong">
          {f.trip} · {f.cabin}
        </span>
        {f.logo ? (
          <Image
            src={f.logo.src}
            alt={f.airline}
            width={f.logo.width}
            height={f.logo.height}
            sizes="8rem"
            className="h-auto max-h-9 w-auto max-w-32 shrink-0 object-contain"
          />
        ) : (
          <span className="truncate text-xs font-semibold text-navy">{f.airline}</span>
        )}
      </div>
      <div aria-hidden className="mt-4 flex items-center gap-3 px-5 font-display text-2xl tracking-wide text-navy">
        {f.fromCode}
        <span className="relative h-px flex-1 border-t border-dashed border-navy/25">
          <Plane className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rotate-45 fill-primary text-primary" />
        </span>
        {f.toCode}
      </div>
      <h3 className="mt-1 px-5 text-sm font-semibold text-navy">
        {f.fromCity} to {f.toCity}
        <span className="font-normal text-muted"> · {f.stops}</span>
      </h3>

      <div className="mt-5 flex flex-1 items-end justify-between gap-4 border-t border-dashed border-line px-5 pb-5 pt-4">
        <div>
          <p className="text-xs font-medium text-muted">Indicative fare from</p>
          <p className="font-display text-3xl tabular-nums leading-tight text-navy">
            {f.price}
            <span className="ml-1 font-sans text-xs font-medium tracking-normal text-muted">per person</span>
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
            <CalendarDays aria-hidden className="size-3.5 shrink-0" />
            Travel {f.travel}
          </p>
          <p className="mt-0.5 text-xs text-muted">Last checked {f.checked}</p>
        </div>
        <Link
          href={`/flights/${f.id}`}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border-2 border-primary px-4 text-sm font-bold text-primary transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:bg-primary group-hover:text-white"
        >
          View fare
          <ArrowRight aria-hidden className="size-4" />
          <span className="sr-only">
            : {f.airline}, {f.fromCity} to {f.toCity}, {f.trip.toLowerCase()}, {f.price} per person
          </span>
        </Link>
      </div>
    </Tag>
  );
}
