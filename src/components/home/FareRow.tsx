import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { FareCardData } from "@/lib/fare-card";
import { offerPath } from "@/lib/offer-slug";
import { cn } from "@/lib/utils";

/**
 * Homepage "Popular flights" row (client mock-up, 16 Dec 2026): one full-width card per row, compact airline logo, the
 * city route as the headline, ONE secondary line (codes · stops · cabin trip), and a pale-blue action area with the
 * solid "Check fares" button plus plain "Call" and "WhatsApp" links. On phones the action area drops below the route
 * and the links wrap. A price shows only for a verified fare (CLAUDE.md publication rule).
 */
const pill = "inline-flex min-h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-primary bg-white px-2 text-xs font-bold text-primary transition-colors hover:bg-accent-soft";

export default function FareRow({ fare, className }: { fare: FareCardData; className?: string }) {
  const { phone, phoneIntl } = siteConfig.contact;
  const waText = encodeURIComponent(`Hi, I'd like a flight quote: ${fare.fromCity} to ${fare.toCity} with ${fare.airline}.`);
  return (
    <article className={cn("group grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] items-center overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-md focus-within:border-primary sm:grid-cols-[9rem_minmax(0,1fr)] lg:min-h-32 lg:grid-cols-[9rem_minmax(0,1fr)_11rem_14.5rem]", className)}>
      <div className="flex h-full items-center justify-center px-3 py-4 sm:px-5">
        {fare.logo ? (
          <Image src={fare.logo.src} alt={fare.airline} width={fare.logo.width} height={fare.logo.height} sizes="(min-width: 640px) 7rem, 4.5rem" className="h-auto max-h-10 w-full object-contain sm:max-h-12" />
        ) : (
          <span className="text-center text-sm font-bold leading-tight text-navy">{fare.airline}</span>
        )}
      </div>
      <div className="min-w-0 py-5 pr-4">
        <h3 className="font-display text-lg leading-tight tracking-tight text-navy sm:text-xl">
          {fare.fromCity} <span aria-hidden>→</span><span className="sr-only">to</span> {fare.toCity}
        </h3>
        <p className="mt-1 text-sm leading-snug text-muted">
          <span aria-hidden>{fare.fromCode} → {fare.toCode} · </span>
          {fare.stops} · {fare.cabin} {fare.trip.toLowerCase()}
          
        </p>
      </div>
      {/* Price line: its own cell (left of the actions), so the action panel holds only the buttons. */}
      <div className="col-span-2 border-t border-dashed border-primary/25 px-4 pb-0 pt-3 max-lg:bg-accent-soft/60 lg:col-span-1 lg:border-t-0 lg:px-2 lg:py-0">
        <p className="text-[0.625rem] font-bold uppercase tracking-[0.12em] text-muted">Fares for your dates</p>
        <p className="font-display text-lg leading-tight text-navy">
          {fare.price ? <>From {fare.price} <span className="font-sans text-xs font-medium text-muted">per person</span></> : "Price on request"}
        </p>
      </div>

      {/* Action panel (client, 16 Dec 2026): the solid call button (the number), then WhatsApp and the quote link. */}
      <div className="col-span-2 grid min-w-0 gap-2 border-t border-dashed border-primary/25 bg-gradient-to-b from-accent-soft/70 to-white px-4 py-4 max-lg:border-t-0 max-lg:bg-none max-lg:bg-accent-soft/60 lg:col-span-1 lg:h-full lg:w-auto lg:content-center lg:border-l lg:border-t-0">
        <a href={`tel:${phoneIntl}`} className="inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-3 py-1 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary-strong">
          <Phone aria-hidden className="size-3 shrink-0" /> {phone}
          <span className="sr-only">: call our London team about {fare.fromCity} to {fare.toCity} with {fare.airline}</span>
        </a>
        <div className="grid grid-cols-2 gap-1.5">
          <a href={`https://wa.me/${phoneIntl.replace(/\D/g, "")}?text=${waText}`} target="_blank" rel="noopener noreferrer" className={pill}>
            WhatsApp
            <span className="sr-only"> about {fare.fromCity} to {fare.toCity} (opens in a new tab)</span>
          </a>
          <Link href={fare.price ? offerPath(fare) : fare.quoteHref} className={pill}>
            {fare.price ? "View fare" : "Get a quote"}
            <span className="sr-only">: {fare.airline}, {fare.fromCity} to {fare.toCity}, {fare.trip.toLowerCase()}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
