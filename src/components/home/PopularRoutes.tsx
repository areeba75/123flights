import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Plane } from "lucide-react";
import SampleNotice from "@/components/flights/SampleNotice";
import Carousel from "@/components/motion/Carousel";
import { Reveal } from "@/components/motion/Reveal";
import { routes } from "@/config/site";
import { popularRoutes, type PopularRoute } from "@/data/home";
import type { Offer } from "@/data/offers";
import { formatDate, formatGBP, tripLabel } from "@/lib/format";
import { getLiveOffers } from "@/lib/offers";
import { FlightPath } from "./decor";

function RouteCard({ route, offer }: { route: PopularRoute; offer?: Offer }) {
  const { from, to, photo } = route;
  const href = offer ? `${routes.quote}?offer=${offer.id}` : `${routes.quote}?route=${route.id}`;

  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg shadow-navy/8 ring-1 ring-navy/5 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/12">
      {/* Photo with location tag */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary to-navy">
        {photo.image ? (
          <Image
            src={photo.image}
            alt={photo.alt ?? ""}
            fill
            sizes="(min-width: 1280px) 16rem, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <span
            aria-hidden
            className="absolute -bottom-4 -right-2 font-display text-8xl leading-none text-white/10 transition-transform duration-700 group-hover:-translate-y-1"
          >
            {to.code}
          </span>
        )}
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-navy/35 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
          <MapPin aria-hidden className="size-3.5" />
          {photo.city}
        </span>
      </div>

      {/* White panel overlapping the photo */}
      <div className="relative -mt-6 flex flex-1 flex-col rounded-t-3xl bg-white px-5 pb-5 pt-5">
        <h3 className="grid grid-cols-[auto_1fr_auto] items-center gap-2">
          <span className="font-display text-3xl leading-none text-navy">
            {from.code}
            <span className="sr-only"> {from.city} to</span>
          </span>
          <span aria-hidden className="flex items-center justify-center gap-1.5 px-1">
            <span className="w-4 border-t-2 border-dotted border-accent" />
            <Plane className="size-4 shrink-0 fill-primary text-primary transition-transform duration-500 group-hover:translate-x-0.5" />
            <span className="w-4 border-t-2 border-dotted border-accent" />
          </span>
          <span className="text-right font-display text-3xl leading-none text-navy">
            {to.code}
            <span className="sr-only"> {to.city}</span>
          </span>
        </h3>
        <p aria-hidden className="mt-1.5 flex justify-between text-sm text-muted">
          <span>{from.city}</span>
          <span>{to.city}</span>
        </p>

        <div className="mt-4 flex flex-1 items-end justify-between gap-3 border-t border-line pt-4">
          {offer ? (
            <p className="text-sm text-muted">
              {/* CLAUDE.md rule 1: indicative, £, per person, last-checked date on every price. */}
              <span className="block text-xs">Indicative fare from</span>
              <span className="block font-display text-3xl leading-tight text-navy">{formatGBP(offer.priceGBP)}</span>
              <span className="block text-xs">per person, {tripLabel[offer.trip].toLowerCase()}</span>
              <span className="block text-xs">Last checked {formatDate(offer.lastChecked)}</span>
            </p>
          ) : (
            <p className="text-sm text-muted">
              <span className="block text-xs">Fares change daily</span>
              <span className="block font-display text-xl leading-tight text-navy">Ask for today&apos;s price</span>
            </p>
          )}
          {/* The ::after stretches this link over the whole card. */}
          <Link
            href={href}
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-primary transition-colors after:absolute after:inset-0 after:rounded-3xl group-hover:bg-primary group-hover:text-white"
          >
            <ArrowRight aria-hidden className="size-5" />
            <span className="sr-only">
              {offer ? "Request this fare" : "Get a flight quote"}: {from.city} to {to.city}
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Homepage shows the top 4 only (as in the design); "View all flights" leads to the full list on /flights. */
const SHOWN = 4;

export default async function PopularRoutes() {
  const shown = popularRoutes.slice(0, SHOWN);
  // Cheapest live economy offer per route (offers arrive sorted by price, expired ones removed).
  const offers = await getLiveOffers();
  const cheapest = (from: string, to: string) =>
    offers.find((o) => o.from === from && o.to === to && o.cabin === "economy");
  const anyPrices = shown.some((r) => cheapest(r.from.code, r.to.code));

  return (
    <section aria-labelledby="routes-title" className="relative isolate overflow-hidden bg-white py-16 sm:py-20">
      {/* Soft blue glows */}
      <span aria-hidden className="absolute -left-32 -top-40 -z-10 size-112 rounded-full bg-accent-soft/70 blur-3xl" />
      <span aria-hidden className="absolute -bottom-40 -right-32 -z-10 size-112 rounded-full bg-accent-soft/60 blur-3xl" />

      <div className="container-site">
        <Reveal className="relative mb-8 flex flex-col gap-6 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-2 text-sm font-semibold text-primary">
              <Plane aria-hidden className="size-4 fill-primary" />
              Popular Routes
            </p>
            <h2 id="routes-title" className="mt-5 max-w-xl text-balance font-display text-4xl leading-[1.05] text-navy sm:text-5xl lg:text-6xl">
              Popular flights from the UK to{" "}
              <span className="relative inline-block text-primary">
                Africa
                <svg
                  aria-hidden
                  viewBox="0 0 120 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-3 left-[8%] h-3 w-[84%] text-primary"
                >
                  <path d="M3 10 Q 60 0 117 9" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
          </div>

          <FlightPath className="-top-10 right-44" />
          <Link
            href={routes.flights}
            className="group inline-flex min-h-13 shrink-0 items-center gap-4 self-start rounded-full border border-line bg-white py-1.5 pl-6 pr-1.5 text-sm font-bold text-navy shadow-md shadow-navy/5 transition-shadow hover:shadow-lg md:self-auto"
          >
            View all flights
            <span className="flex size-10 items-center justify-center rounded-full bg-primary text-white transition-colors group-hover:bg-primary-strong">
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </Reveal>

        {anyPrices && (
          <div className="mb-5">
            <SampleNotice />
          </div>
        )}
        <Reveal>
          <Carousel label="Popular routes">
            {shown.map((r) => (
              <RouteCard key={r.id} route={r} offer={cheapest(r.from.code, r.to.code)} />
            ))}
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
