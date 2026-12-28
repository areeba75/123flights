import PageHeading from "@/components/layout/PageHeading";
import FlightHeroImage from "@/components/flights/FlightHeroImage";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, CalendarRange, ChevronRight, Luggage, Plane } from "lucide-react";
import { routes } from "@/config/site";
import { airlineLogos } from "@/data/airlines";
import type { Offer } from "@/data/offers";
import { cabinLabel, formatDayDate, formatDuration, formatGBP, formatMonth, stopsLabel, tripLabel } from "@/lib/format";
import { summariseJourney } from "@/lib/itinerary";
import { airportByCode } from "@/lib/search";

import BackToResults from "./BackToResults";
import type { FareState } from "./QuoteActions";
import { FlightActions } from "./FlightActions";

const cityOf = (code: string) => airportByCode(code)?.city ?? code;
/** "London Heathrow", "Dubai International" (never "Dubai Dubai International"). */
const airportName = (code: string) => {
  const a = airportByCode(code);
  if (!a) return code;
  if (!a.name || a.name === a.city) return a.city;
  return a.name.startsWith(a.city) ? a.name : `${a.city} ${a.name}`;
};

/**
 * Flight details hero: destination photo with the H1, and a white boarding pass overlapping its
 * bottom edge that carries the whole fare summary: airline · route with duration and stops ·
 * baggage and travel dates · starting-from price (indicative, per person; no last-checked date on cards, client 25 Nov 2026)
 * and the main quote and call actions. Built ONLY from the fare's own data; missing values say
 * "on request". H1 and pass are static server content (visible on first paint); the photo is the LCP.
 */
export default function FlightHero({ offer, state, image }: { offer: Offer; state: FareState; image: string }) {
  const fromCity = cityOf(offer.from);
  const toCity = cityOf(offer.to);
  const out = offer.itinerary ? summariseJourney(offer.itinerary.outbound) : undefined;
  const outboundDate = offer.itinerary?.outbound.segments[0]?.depart;
  const minutes = out?.totalMins ?? offer.durationMins;
  const duration = minutes ? `${formatDuration(minutes)}${out?.totalMins ? "" : " typical"}` : "Duration on request";
  const stops = stopsLabel(offer.stops, offer.via ? cityOf(offer.via) : undefined);
  const logo = airlineLogos[offer.airline];
  const initials = offer.airline
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  const facts = [
    { icon: Luggage, label: "Checked baggage", value: offer.baggage || "On request" },
    {
      icon: CalendarRange,
      label: outboundDate ? "Departs" : offer.travelFrom ? "Seen for travel" : "Travel dates",
      value: outboundDate
        ? formatDayDate(outboundDate)
        : offer.travelFrom && offer.travelTo
          ? `${formatMonth(offer.travelFrom)} – ${formatMonth(offer.travelTo)}`
          : "Your choice",
    },
  ];

  return (
    <>
      <section aria-labelledby="flight-title" className="relative isolate overflow-hidden bg-navy pb-32 text-white sm:pb-40">
        <FlightHeroImage src={image} alt="" sizes="100vw" className="-z-20 object-cover" />
        {/* Wash: strong behind the headline (left), lighter so the destination shows (right). */}
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/82 via-navy-deep/68 via-58% to-navy-deep/20 md:bg-gradient-to-r md:from-navy-deep/85 md:via-navy-deep/58 md:to-transparent" />

        <div className="container-site pt-4">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <BackToResults tone="dark" fallbackHref={`${routes.results}?from=${offer.from}&to=${offer.to}`} />
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-sm text-white/70">
                <li>
                  <Link href="/" className="inline-flex min-h-11 items-center hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" />
                </li>
                <li>
                  <Link href={routes.flights} className="inline-flex min-h-11 items-center hover:text-white">
                    Flights
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-3.5" />
                </li>
                <li aria-current="page" className="font-semibold text-white">
                  Flight details
                </li>
              </ol>
            </nav>
          </div>

          <div className="mt-6 max-w-3xl sm:mt-12">
            {/* Client, 25 Nov 2026: no "Indicative fare: subject to confirmation" / "Last checked" badge in the hero.
                Client, 4 Dec 2026: the price box shows "Starting from £X per person" only (no "Indicative" line). */}
            {state === "expired" && (
              <p className="mb-4 text-sm">
                <span role="status" className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-900">
                  <AlertCircle aria-hidden className="size-4" /> This fare is no longer available
                </span>
              </p>
            )}
            <PageHeading id="flight-title" className="max-w-[16ch] text-balance font-display">
              Flights from {fromCity} to {toCity}
            </PageHeading>
            <p className="mb-6 mt-4 max-w-xl text-lg leading-relaxed">
              {tripLabel[offer.trip]} &middot; {cabinLabel[offer.cabin]} &middot; {offer.airline}
            </p>
            <FlightActions />
          </div>
        </div>
      </section>

      <div className="container-site relative z-10 -mt-24 sm:-mt-28">
        <section aria-label="Fare summary" className="grid items-center gap-5 rounded-2xl border border-line bg-white p-5 text-navy shadow-lg shadow-navy/10 sm:p-7 lg:grid-cols-[1fr_2fr_1fr]">
          <div className="flex items-center gap-3 lg:flex-col lg:items-start">
            {logo ? <Image src={logo.src} alt="" width={logo.width} height={logo.height} sizes="9rem" className="h-9 w-auto max-w-36 object-contain" /> : initials}
            <span className="font-bold">{offer.airline}</span>
          </div>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 lg:border-x lg:border-line lg:px-6">
            <div>
              <p className="font-display text-3xl sm:text-4xl">{offer.from}</p>
              <p className="text-xs text-muted sm:text-sm">{airportName(offer.from)}</p>
            </div>
            <div className="grid max-w-28 justify-items-center gap-1 text-center text-xs font-semibold sm:max-w-44">
              {duration}
              <div className="flex w-full items-center gap-1 text-primary" aria-hidden>
                <span className="flex-1 border-t border-dashed" /><Plane className="size-5 rotate-45" /><span className="flex-1 border-t border-dashed" />
              </div>
              {stops}
            </div>
            <div className="text-right">
              <p className="font-display text-3xl sm:text-4xl">{offer.to}</p>
              <p className="text-xs text-muted sm:text-sm">{airportName(offer.to)}</p>
            </div>
          </div>
          <div className="lg:text-center">
            {state === "fare" && offer.priceGBP != null ? (
              <p className="text-sm">Starting from <strong className="font-display text-3xl text-primary lg:block">{formatGBP(offer.priceGBP)}</strong> per person</p>
            ) : (
              <p className="font-bold">{state === "expired" ? "Fare no longer available" : "Price on request"}</p>
            )}
          </div>
          <ul className="flex flex-wrap justify-center gap-x-10 gap-y-2 border-t border-line pt-4 text-sm lg:col-span-full">
            {facts.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex flex-wrap items-center gap-2">
                <Icon aria-hidden className="size-4 text-primary" />
                <span className="text-muted">{label}:</span>
                <span className="font-semibold">{value}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
