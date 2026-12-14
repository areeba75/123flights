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
import { cn } from "@/lib/utils";
import BackToResults from "./BackToResults";
import type { FareState } from "./QuoteActions";
import OpenQuoteButton from "./OpenQuoteButton";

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
 * and the main "Request this fare" CTA. Built ONLY from the fare's own data; missing values say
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
      <section aria-labelledby="flight-title" className="relative isolate overflow-hidden bg-navy pb-24 text-white sm:pb-28">
        <FlightHeroImage src={image} alt="" sizes="100vw" className="-z-20 object-cover" />
        {/* Wash: strong behind the headline (left), lighter so the destination shows (right). */}
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/75 via-navy/40 to-transparent" />
        <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-t from-navy/40 to-transparent" />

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

          <div className="mt-5 max-w-2xl sm:mt-8">
            {/* Client, 25 Nov 2026: no "Indicative fare: subject to confirmation" / "Last checked" badge in the hero.
                Client, 4 Dec 2026: the price box shows "Starting from £X per person" only (no "Indicative" line). */}
            {state === "expired" && (
              <p className="mb-4 text-sm">
                <span role="status" className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-900">
                  <AlertCircle aria-hidden className="size-4" /> This fare is no longer available
                </span>
              </p>
            )}
            <h1 id="flight-title" className="text-balance font-display text-4xl leading-[1.02] sm:text-6xl">
              {fromCity} to {toCity} <span className="text-accent">flight details</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/85">
              {offer.fareShown
                ? "A fare our team has seen on this route. Request it and a travel agent confirms the price and times for your dates."
                : "Tell us your dates and a travel agent checks fares and times on this route for you."}
            </p>
          </div>
        </div>
      </section>

      {/* Boarding pass: the fare summary, overlapping the hero. */}
      <div className="container-site relative z-10 -mt-20 sm:-mt-24">
        <section aria-label="Fare summary" className="drop-shadow-[0_24px_40px_rgba(6,29,52,0.16)]">
          <div className="ticket-notch grid overflow-hidden rounded-3xl bg-white text-navy ring-1 ring-line lg:grid-cols-[minmax(0,1fr)_17rem]">
            {/* Route side */}
            <div className="p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="flex h-11 min-w-11 items-center justify-center rounded-xl bg-white px-2 font-display text-sm text-primary-strong ring-1 ring-line"
                  >
                    {logo ? (
                      <Image src={logo.src} alt="" width={logo.width} height={logo.height} sizes="6rem" className="h-6 w-auto max-w-20 object-contain" />
                    ) : (
                      initials
                    )}
                  </span>
                  <p className="leading-tight">
                    <span className="block font-display text-lg">{offer.airline}</span>
                    <span className="text-sm text-muted">
                      {tripLabel[offer.trip]} · {cabinLabel[offer.cabin]}
                    </span>
                  </p>
                </div>
                <span className="hidden items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-muted sm:inline-flex">
                  <Plane aria-hidden className="size-3.5 fill-primary text-primary" /> Flight summary
                </span>
              </div>

              {/* Route */}
              <div className="mt-6 grid grid-cols-[auto_minmax(4.5rem,1fr)_auto] items-center gap-2 sm:gap-6">
                <div>
                  <p className="font-display text-3xl leading-none tracking-tight min-[400px]:text-4xl sm:text-6xl">{offer.from}</p>
                  <p className="mt-1.5 max-w-[6.5rem] text-xs text-muted sm:max-w-none sm:text-sm">{airportName(offer.from)}</p>
                </div>
                <div className="flex min-w-0 flex-col items-center text-center">
                  <span className="whitespace-nowrap text-xs font-semibold text-navy sm:text-sm">{duration}</span>
                  <span aria-hidden className="relative my-1.5 flex w-full items-center">
                    <span className="size-2.5 shrink-0 rounded-full border-2 border-primary bg-white" />
                    <span className="h-px flex-1 border-t-2 border-dashed border-primary/35" />
                    <span className="mx-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-md shadow-primary/30 sm:mx-1 sm:size-8">
                      <Plane className="size-3.5 fill-white sm:size-4" />
                    </span>
                    <span className="h-px flex-1 border-t-2 border-dashed border-primary/35" />
                    <span className="size-2.5 shrink-0 rounded-full bg-primary" />
                  </span>
                  <span
                    className={cn(
                      "max-w-full truncate rounded-full px-2.5 py-0.5 text-xs font-semibold",
                      offer.stops === 0 ? "bg-accent-soft text-primary-strong" : "bg-mist text-navy",
                    )}
                  >
                    {stops}
                  </span>
                </div>
                <div className="text-right">
                  <p className="font-display text-3xl leading-none tracking-tight min-[400px]:text-4xl sm:text-6xl">{offer.to}</p>
                  <p className="mt-1.5 ml-auto max-w-[6.5rem] text-xs text-muted sm:max-w-none sm:text-sm">{airportName(offer.to)}</p>
                </div>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4 text-sm">
                {facts.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-center gap-2">
                    <Icon aria-hidden className="size-4 text-primary" />
                    <span className="text-muted">{label}:</span>
                    <span className="font-semibold">{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price stub (tear line on the left from lg; on top below lg) */}
            <div className="flex flex-col justify-center gap-4 border-t-2 border-dashed border-line bg-gradient-to-br from-accent-soft/60 to-mist p-5 sm:p-7 lg:border-l-2 lg:border-t-0">
              {state === "fare" && offer.priceGBP != null ? (
                <>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-strong">Starting from</p>
                    <p className="mt-1 flex items-baseline gap-1.5">
                      <span className="font-display text-4xl tabular-nums sm:text-5xl">{formatGBP(offer.priceGBP)}</span>
                      <span className="text-sm text-muted">per person</span>
                    </p>
                  </div>
                  <OpenQuoteButton className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white shadow-lg shadow-primary/30 transition-colors hover:bg-primary-strong">
                    Request this fare
                  </OpenQuoteButton>
                  <p className="-mt-1 text-center text-xs text-muted">Free quote from a travel agent</p>
                </>
              ) : state === "quote" ? (
                // No supplier-verified fare (5 Dec 2026 rule): never "no longer available" for a record that never was.
                <>
                  <p className="text-sm text-navy">
                    <strong className="block font-display text-lg">Fares for your dates</strong>
                    Tell us when you&apos;d like to travel and we&apos;ll check this route for you.
                  </p>
                  <OpenQuoteButton className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white shadow-lg shadow-primary/30 transition-colors hover:bg-primary-strong">
                    Check fares for your dates
                  </OpenQuoteButton>
                  <p className="-mt-1 text-center text-xs text-muted">Free quote from a travel agent</p>
                </>
              ) : (
                <>
                  <p className="text-sm text-navy">
                    <strong className="block font-display text-lg">Fare no longer available</strong>
                    Ask us for today&apos;s price on this route.
                  </p>
                  <OpenQuoteButton className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-primary-strong">
                    Get a flight quote
                  </OpenQuoteButton>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
