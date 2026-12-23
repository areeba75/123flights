import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { FareCardData } from "@/lib/fare-card";
import { offerPath } from "@/lib/offer-slug";

export default function FareRow({ fare }: { fare: FareCardData }) {
  const { phone, phoneIntl } = siteConfig.contact;
  const waText = encodeURIComponent(`Hi, I'd like a flight quote: ${fare.fromCity} to ${fare.toCity} with ${fare.airline}.`);
  return (
    <article className="group grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] items-center overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-md focus-within:border-primary sm:grid-cols-[9rem_minmax(0,1fr)] lg:min-h-24 lg:grid-cols-[15%_minmax(0,1fr)_20%_260px]">
      <div className="flex h-full items-center justify-center px-3 py-4 sm:px-5">
        {fare.logo ? (
          <Image src={fare.logo.src} alt={fare.airline} width={fare.logo.width} height={fare.logo.height} sizes="(min-width: 640px) 7rem, 4.5rem" className="h-auto max-h-10 w-full object-contain sm:max-h-12" />
        ) : (
          <span className="text-center text-sm font-bold leading-tight text-navy">{fare.airline}</span>
        )}
      </div>
      <div className="min-w-0 py-4 pr-3 lg:border-l lg:border-line lg:py-1 lg:pl-6">
        <h3 className="font-display text-lg leading-tight tracking-tight text-navy sm:text-xl">
          {fare.fromCity} <span aria-hidden>→</span><span className="sr-only">to</span> {fare.toCity}
        </h3>
        <p className="mt-1 text-sm leading-snug text-muted">
          <span aria-hidden>{fare.fromCode} → {fare.toCode} · </span>
          {fare.stops} · {fare.cabin} {fare.trip.toLowerCase()}

        </p>
      </div>
      {/* Price line: its own cell (left of the actions), so the action panel holds only the buttons. */}
      <div className="col-span-2 border-t border-dashed border-primary/25 px-4 pb-0 pt-3 lg:border-l lg:border-line lg:col-span-1 lg:border-t-0 lg:px-5 lg:py-0">
        <p className="text-[0.625rem] font-bold uppercase tracking-[0.12em] text-muted">Fares for your dates</p>
        <p className="font-display text-lg leading-tight text-navy">
          {fare.price ? <>From {fare.price} <span className="font-sans text-xs font-medium text-muted">per person</span></> : "Price on request"}
        </p>
      </div>

      <div className="col-span-2 flex min-w-0 flex-col items-center px-3 py-3 text-xs font-bold text-primary lg:col-span-1">
        <Link href={fare.price ? offerPath(fare) : fare.quoteHref} className="home-button fare-action">
          {fare.price ? "View fare" : "Get a quote"} <ArrowRight aria-hidden size={17} />
          <span className="sr-only">: {fare.airline}, {fare.fromCity} to {fare.toCity}, {fare.trip.toLowerCase()}</span>
        </Link>
        <div className="flex max-w-full flex-wrap items-center justify-center gap-x-4">
          <a href={`tel:${phoneIntl}`} className="inline-flex min-h-9 items-center gap-1 hover:underline">
            <Phone aria-hidden className="size-3" /> {phone}
            <span className="sr-only">: call our London team about {fare.fromCity} to {fare.toCity} with {fare.airline}</span>
          </a>
          <a href={`https://wa.me/${phoneIntl.replace(/\D/g, "")}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center hover:underline">
            WhatsApp<span className="sr-only"> about {fare.fromCity} to {fare.toCity} (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
