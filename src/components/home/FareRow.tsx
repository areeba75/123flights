import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CallWhatsApp from "@/components/shared/CallWhatsApp";
import type { FareCardData } from "@/lib/fare-card";
import { offerPath } from "@/lib/offer-slug";
import { cn } from "@/lib/utils";

/**
 * Homepage "Popular flights" row (client mock-up, 16 Dec 2026): one full-width card per row, compact airline logo, the
 * city route as the headline, ONE secondary line (codes · stops · cabin trip), and a pale-blue action area with the
 * solid "Check fares" button plus plain "Call" and "WhatsApp" links. On phones the action area drops below the route
 * and the links wrap. A price shows only for a verified fare (CLAUDE.md publication rule).
 */
export default function FareRow({ fare, className }: { fare: FareCardData; className?: string }) {
  return (
    <article className={cn("group grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] items-center overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-md focus-within:border-primary sm:grid-cols-[9rem_minmax(0,1fr)] lg:grid-cols-[10rem_minmax(0,1fr)_auto]", className)}>
      <div className="flex h-full items-center justify-center px-3 py-4 sm:px-5">
        {fare.logo ? (
          <Image src={fare.logo.src} alt={fare.airline} width={fare.logo.width} height={fare.logo.height} sizes="(min-width: 640px) 7rem, 4.5rem" className="h-auto max-h-10 w-full object-contain sm:max-h-12" />
        ) : (
          <span className="text-center text-sm font-bold leading-tight text-navy">{fare.airline}</span>
        )}
      </div>
      <div className="min-w-0 py-4 pr-4">
        <h3 className="font-display text-xl leading-tight tracking-tight text-navy sm:text-2xl">
          {fare.fromCity} <span aria-hidden>→</span><span className="sr-only">to</span> {fare.toCity}
        </h3>
        <p className="mt-1 text-sm leading-snug text-muted">
          <span aria-hidden>{fare.fromCode} → {fare.toCode} · </span>
          {fare.stops} · {fare.cabin} {fare.trip.toLowerCase()}
          {fare.price && <> · From <strong className="text-navy">{fare.price}</strong> per person</>}
        </p>
      </div>
      <div className="col-span-2 flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-dashed border-primary/25 bg-accent-soft/80 px-4 py-3 lg:col-span-1 lg:h-full lg:flex-nowrap lg:justify-start lg:gap-x-2 lg:border-l lg:border-t-0 lg:px-6">
        <Link href={fare.price ? offerPath(fare) : fare.quoteHref} className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-5 py-2 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary-strong max-sm:w-full lg:min-h-12">
          {fare.price ? "View fare" : "Check fares"} <ArrowRight aria-hidden className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
          <span className="sr-only">: {fare.airline}, {fare.fromCity} to {fare.toCity}, {fare.trip.toLowerCase()}</span>
        </Link>
        <CallWhatsApp variant="text" topic={`${fare.fromCity} to ${fare.toCity} with ${fare.airline}`} className="max-sm:w-full max-sm:justify-around" />
      </div>
    </article>
  );
}
