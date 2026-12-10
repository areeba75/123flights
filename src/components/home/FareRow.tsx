import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import type { FareCardData } from "@/lib/fare-card";
import { offerPath } from "@/lib/offer-slug";
import { cn } from "@/lib/utils";

export default function FareRow({ fare, className }: { fare: FareCardData; className?: string }) {
  return (
    <article className={cn("group relative grid min-w-0 grid-cols-[6rem_minmax(0,1fr)] items-center gap-x-3 overflow-hidden rounded-2xl border border-line bg-gradient-to-r from-mist to-white pl-1 shadow-sm transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-md focus-within:border-primary sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-4 lg:min-h-30 lg:grid-cols-[11rem_minmax(0,1fr)_auto]", className)}>
      <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan to-green" />
      <div className="my-3 ml-2 flex min-h-14 items-center justify-center rounded-xl border border-line/80 bg-white px-2 py-2 sm:ml-4 sm:px-3 lg:min-h-17">
        {fare.logo ? (
          <Image src={fare.logo.src} alt={fare.airline} width={fare.logo.width} height={fare.logo.height} sizes="(min-width: 1024px) 8.5rem, (min-width: 640px) 6.5rem, 4.5rem" className="h-auto max-h-11 w-full object-contain lg:max-h-12" />
        ) : (
          <span className="text-center text-sm font-bold leading-tight text-navy">{fare.airline}</span>
        )}
      </div>
      <div className="grid min-w-0 items-center gap-x-4 gap-y-2 py-4 pr-3 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:py-5">
        <div className="min-w-0">
          <h3 className="font-display text-lg leading-tight tracking-tight text-navy sm:text-xl lg:text-2xl">
            {fare.fromCity} <span aria-hidden>→</span><span className="sr-only">to</span> {fare.toCity}
          </h3>
          <p aria-hidden className="mt-1.5 flex w-fit items-center gap-1.5 rounded-md bg-accent-soft px-2 py-1 text-xs font-extrabold tracking-wider text-primary-strong">
            {fare.fromCode} <Plane className="size-3" /> {fare.toCode}
          </p>
        </div>
        <div className="min-w-0 text-sm leading-snug text-muted">
          <p className="font-semibold text-navy">{fare.stops}</p>
          <p className="lg:mt-1">{fare.cabin} · {fare.trip}</p>
        </div>
      </div>
      <div className="col-span-2 flex min-w-0 flex-wrap items-center justify-end gap-2 border-t border-dashed border-primary/25 bg-accent-soft/75 px-3 py-2 lg:col-span-1 lg:h-full lg:flex-col lg:items-stretch lg:justify-center lg:border-l lg:border-t-0 lg:px-5 lg:py-4">
        {fare.price && (
          <div className="mr-auto text-xs text-navy lg:mr-0">
            From <strong className="text-sm">{fare.price}</strong> per person
            {fare.travel && <p className="text-muted">Travel {fare.travel}</p>}
          </div>
        )}
        <Link href={fare.price ? offerPath(fare) : fare.quoteHref} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary-strong lg:min-h-12 lg:px-5">
          {fare.price ? "View fare" : "Check fares"} <ArrowRight aria-hidden className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
          <span className="sr-only">: {fare.airline}, {fare.fromCity} to {fare.toCity}, {fare.trip.toLowerCase()}</span>
        </Link>
      </div>
    </article>
  );
}
