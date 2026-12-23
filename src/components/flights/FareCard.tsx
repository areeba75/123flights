import Image from "next/image";
import Link from "next/link";
import CallWhatsApp from "@/components/shared/CallWhatsApp";
import { ArrowRight, CalendarDays, PlaneTakeoff } from "lucide-react";
import type { FareCardData } from "@/lib/fare-card";
import { offerPath } from "@/lib/offer-slug";
import { cn } from "@/lib/utils";

/**
 * Compact, photo-free fare card (homepage region tabs, Airline deals page, airline guides). Header: airline logo plate
 * (or the airline name when we have no logo file) beside the route, cities · stops and cabin · trip; then the fare as
 * the focal point, then the facts: indicative, per person, trip type, cabin, travel period (no last-checked date: client, 25 Nov 2026)
 * (CLAUDE.md rule 1). The whole card is clickable through the "View fare" link (::after overlay).
 */
export default function FareCard({
  fare: f,
  className,
  as: Tag = "article",
  variant = "default",
  stacked = false,
  notchClass = "bg-white",
}: {
  fare: FareCardData;
  className?: string;
  as?: "article" | "li";
  /** "ticket": boarding-pass look (big airport codes, perforated stub with side notches). Notches assume a white section. */
  variant?: "default" | "ticket";
  /** Ticket only: keep the vertical (stacked) layout at every width, for 2-3 column grids. Default: long and horizontal from md. */
  stacked?: boolean;
  /** Ticket only: background class of the section behind the card, used to cut the perforation notches (default bg-white). */
  notchClass?: string;
}) {
  if (variant === "ticket") return <TicketCard fare={f} className={className} as={Tag} stacked={stacked} notchClass={notchClass} />;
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

/** Boarding-pass style card, long and horizontal from md: ticket body, perforation with notches, stub with the CTA. */
function TicketCard({
  fare: f,
  className,
  as: Tag,
  stacked,
  notchClass,
}: {
  fare: FareCardData;
  className?: string;
  as: "article" | "li";
  stacked: boolean;
  notchClass: string;
}) {
  // Responsive (md:) classes apply only to the wide layout; whole class names stay literal so Tailwind sees them.
  const w = (wide: string) => (stacked ? "" : wide);
  return (
    <Tag
      className={cn(
        "group relative flex flex-col rounded-3xl border border-primary/20 bg-white shadow-md shadow-navy/10 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-lg has-[a:focus-visible]:border-primary motion-reduce:hover:translate-y-0",
        w("md:flex-row"),
        className,
      )}
    >
      <div className={cn("flex min-w-0 flex-1 flex-col overflow-hidden rounded-t-3xl bg-gradient-to-b from-accent-soft to-white", w("md:rounded-l-3xl md:rounded-tr-none md:bg-gradient-to-r"))}>
        <span aria-hidden className="block h-1.5 bg-gradient-to-r from-primary via-cyan to-green" />
        <div className={cn("flex flex-1 flex-col gap-4 px-5 py-5", stacked ? "justify-start" : "justify-center", w("md:px-7"))}>
          <div className="flex items-center justify-between gap-3">
            <span className="flex h-12 w-24 shrink-0 items-center justify-center rounded-xl bg-white px-2 shadow-sm shadow-navy/10">
              {f.logo ? (
                <Image src={f.logo.src} alt={f.airline} width={f.logo.width} height={f.logo.height} sizes="6rem" className="h-auto max-h-8 w-auto max-w-full object-contain" />
              ) : (
                <span className="text-center text-xs font-bold leading-tight text-navy">{f.airline}</span>
              )}
            </span>
            <span aria-hidden className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-primary-strong">Flight enquiry</span>
          </div>

          <div aria-hidden className="flex items-center gap-4">
            <div>
              <p className={cn("font-display text-4xl leading-none text-navy", w("md:text-5xl"))}>{f.fromCode}</p>
              <p className="mt-1 text-xs text-muted">{f.fromCity}</p>
            </div>
            <div className="flex flex-1 items-center gap-1.5 text-primary">
              <span className="h-px flex-1 border-t-2 border-dashed border-primary/40" />
              <PlaneTakeoff className="size-5 shrink-0" />
              <span className="h-px flex-1 border-t-2 border-dashed border-primary/40" />
            </div>
            <div className="text-right">
              <p className={cn("font-display text-4xl leading-none text-navy", w("md:text-5xl"))}>{f.toCode}</p>
              <p className="mt-1 text-xs text-muted">{f.toCity}</p>
            </div>
          </div>
          <h3 className="sr-only">
            {f.fromCity} to {f.toCity}
          </h3>

          <dl className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <dt className="font-medium uppercase tracking-wider text-muted">Cabin</dt>
              <dd className="mt-0.5 text-sm font-semibold text-navy">{f.cabin}</dd>
            </div>
            <div>
              <dt className="font-medium uppercase tracking-wider text-muted">Trip</dt>
              <dd className="mt-0.5 text-sm font-semibold text-navy">{f.trip}</dd>
            </div>
            <div>
              <dt className="font-medium uppercase tracking-wider text-muted">Route</dt>
              <dd className="mt-0.5 text-sm font-semibold text-navy">{f.stops}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Perforation: horizontal on phones (and always when stacked), vertical from md when wide; a notch is cut into each end. */}
      <div aria-hidden className={cn("relative h-0 border-t-2 border-dashed border-primary/30", w("md:h-auto md:w-0 md:border-l-2 md:border-t-0"))}>
        <span className={cn("absolute -left-3.5 -top-3.5 size-7 rounded-full border border-primary/20 [clip-path:inset(0_0_0_50%)]", notchClass, w("md:-left-3.5 md:-top-3.5 md:[clip-path:inset(50%_0_0_0)]"))} />
        <span className={cn("absolute -right-3.5 -top-3.5 size-7 rounded-full border border-primary/20 [clip-path:inset(0_50%_0_0)]", notchClass, w("md:-bottom-3.5 md:left-auto md:right-auto md:-left-3.5 md:top-auto md:[clip-path:inset(0_0_50%_0)]"))} />
      </div>

      <div className={cn("flex flex-col justify-center gap-4 px-5 pb-5 pt-5", w("md:w-[260px] md:shrink-0 md:px-4"))}>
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
          className="inline-flex min-h-11 self-center items-center justify-center gap-1.5 rounded-full border-2 border-primary px-[24px] text-sm font-bold text-primary transition-colors after:absolute after:inset-0 after:rounded-3xl group-hover:bg-primary group-hover:text-white"
        >
          {f.price ? "View fare" : "Check fares"}
          <ArrowRight aria-hidden className="size-4" />
          <span className="sr-only">
            : {f.airline}, {f.fromCity} to {f.toCity}, {f.trip.toLowerCase()}
            {f.price ? `, ${f.price} per person` : ", for your dates"}
          </span>
        </Link>
        <CallWhatsApp className="flex flex-wrap justify-center" topic={`${f.fromCity} to ${f.toCity} with ${f.airline}`} />
      </div>
    </Tag>
  );
}
