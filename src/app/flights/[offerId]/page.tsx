import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, BadgeCheck, ChevronRight, Headset, MessageSquareText, ShieldCheck } from "lucide-react";
import AlternativeFlights from "@/components/flight-details/AlternativeFlights";
import BackToResults from "@/components/flight-details/BackToResults";
import Baggage from "@/components/flight-details/Baggage";
import FareConditions from "@/components/flight-details/FareConditions";
import FlightFaqs from "@/components/flight-details/FlightFaqs";
import FlightOverview from "@/components/flight-details/FlightOverview";
import Itinerary from "@/components/flight-details/Itinerary";
import RouteInfo from "@/components/flight-details/RouteInfo";
import QuoteActions, { MobileBarSpacer } from "@/components/flight-details/QuoteActions";
import SampleNotice from "@/components/flights/SampleNotice";
import { routes, siteConfig } from "@/config/site";
import { airportLabel } from "@/data/airports";
import type { Offer } from "@/data/offers";
import { cabinLabel, formatDate, formatDayDate, formatGBP, tripLabel } from "@/lib/format";
import { getAllOfferIds, getLiveOffers, getOfferById } from "@/lib/offers";
import { airportByCode } from "@/lib/search";

/** Prerender every known fare (live and expired); unknown ids render on demand and 404. */
export async function generateStaticParams() {
  return (await getAllOfferIds()).map((offerId) => ({ offerId }));
}

const cityOf = (code: string) => airportByCode(code)?.city ?? code;
const labelOf = (code: string) => {
  const a = airportByCode(code);
  return a ? airportLabel(a) : code;
};

export async function generateMetadata({ params }: PageProps<"/flights/[offerId]">): Promise<Metadata> {
  const { offerId } = await params;
  const found = await getOfferById(offerId);
  if (!found) return { title: "Flight not found", robots: { index: false, follow: true } };
  const { offer } = found;
  const from = cityOf(offer.from);
  const to = cityOf(offer.to);
  return {
    title: `Flights from ${from} to ${to}: Flight Details`,
    description: `${offer.airline} ${tripLabel[offer.trip].toLowerCase()} flights from ${labelOf(offer.from)} to ${to}: times, baggage and fare conditions. Indicative fare from ${formatGBP(offer.priceGBP)} per person.`,
    alternates: { canonical: `/flights/${offer.id}` },
    // Fares expire and change daily: keep these out of the index (docs/SEO.md). Links are still followed.
    robots: { index: false, follow: true },
  };
}

const reassurance = [
  { icon: Headset, title: "UK-based travel team", body: `Call our London team on ${siteConfig.contact.phone}.` },
  { icon: MessageSquareText, title: "A personal quotation", body: "A real agent checks your dates and replies, usually within hours." },
  { icon: ShieldCheck, title: "Nothing booked until you approve", body: "An enquiry is free and never reserves or charges anything." },
];

export default async function FlightDetailsPage({ params }: PageProps<"/flights/[offerId]">) {
  const { offerId } = await params;
  const found = await getOfferById(offerId);
  if (!found) notFound();
  const { offer, live } = found;

  const fromCity = cityOf(offer.from);
  const toCity = cityOf(offer.to);
  const outboundDate = offer.itinerary?.outbound.segments[0]?.depart;

  const alternatives: Offer[] = (await getLiveOffers()).filter((o) => o.to === offer.to && o.id !== offer.id).slice(0, 3);

  const summary = {
    routeLabel: `${labelOf(offer.from).replace(/ \([A-Z]{3}\)$/, "")} → ${toCity}`,
    tripLabel: tripLabel[offer.trip],
    cabinLabel: cabinLabel[offer.cabin],
    airline: offer.airline,
    priceGBP: offer.priceGBP,
    taxesIncluded: offer.taxesIncluded,
    lastChecked: formatDate(offer.lastChecked),
    live,
  };
  const known = {
    offerId: offer.id,
    trip: offer.trip,
    cabin: offer.cabin,
    fromLabel: labelOf(offer.from),
    toLabel: labelOf(offer.to),
    depart: outboundDate?.slice(0, 10),
    ret: offer.itinerary?.inbound?.segments[0]?.depart?.slice(0, 10),
    travelWindow: `${formatDate(offer.travelFrom)} – ${formatDate(offer.travelTo)}`,
  };

  return (
    <main className="bg-mist">
      {/* ---------- Page header ---------- */}
      <div className="border-b border-line bg-white">
        <div className="container-site pb-7 pt-4 sm:pb-8">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <BackToResults fallbackHref={`${routes.results}?from=${offer.from}&to=${offer.to}`} />
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
                <li>
                  <Link href="/" className="inline-flex min-h-11 items-center hover:text-navy">Home</Link>
                </li>
                <li aria-hidden><ChevronRight className="size-3.5" /></li>
                <li>
                  <Link href={routes.flights} className="inline-flex min-h-11 items-center hover:text-navy">Flights</Link>
                </li>
                <li aria-hidden><ChevronRight className="size-3.5" /></li>
                <li aria-current="page" className="font-semibold text-navy">Flight details</li>
              </ol>
            </nav>
          </div>

          <h1 className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl lg:text-5xl">
            {fromCity} to {toCity} <span className="text-primary">flight details</span>
          </h1>
          <p className="mt-2 text-base text-muted">
            {offer.airline} · {tripLabel[offer.trip]} · {cabinLabel[offer.cabin]} ·{" "}
            {outboundDate ? `Departs ${formatDayDate(outboundDate)}` : `Seen for travel ${known.travelWindow}`}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            {live ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 font-semibold text-primary-strong">
                <BadgeCheck aria-hidden className="size-4" /> Indicative fare: subject to confirmation
              </span>
            ) : (
              <span role="status" className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 font-semibold text-amber-900">
                <AlertCircle aria-hidden className="size-4" /> This fare is no longer available
              </span>
            )}
            <span className="text-muted">Last checked {formatDate(offer.lastChecked)}</span>
          </div>
          <div className="mt-5">
            <SampleNotice />
          </div>
        </div>
      </div>

      {/* ---------- Body: details + sticky quote summary ---------- */}
      <div className="container-site grid items-start gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="grid min-w-0 gap-6">
          {!live && (
            <p className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-950">
              <strong>This fare has expired.</strong> The details below are what our team saw on {formatDate(offer.lastChecked)}.
              Request a new quote for this route, or see the alternatives below.
            </p>
          )}
          <FlightOverview offer={offer} />
          <Itinerary offer={offer} />
          <Baggage offer={offer} />
          <FareConditions offer={offer} />

          <section aria-labelledby="reassurance-title" className="rounded-3xl border border-line bg-white p-5 sm:p-7">
            <h2 id="reassurance-title" className="sr-only">Why request through 123Flights</h2>
            <ul className="grid gap-5 sm:grid-cols-3">
              {reassurance.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-3">
                  <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                  <p className="text-sm">
                    <span className="block font-semibold text-navy">{title}</span>
                    <span className="text-muted">{body}</span>
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <RouteInfo from={offer.from} to={offer.to} fromCity={fromCity} toCity={toCity} />

          <FlightFaqs />
        </div>

        <div className="lg:sticky lg:top-24">
          <QuoteActions summary={summary} flight={known} />
        </div>
      </div>

      {alternatives.length > 0 && (
        <div className="container-site pb-14">
          <AlternativeFlights offers={alternatives} />
        </div>
      )}
      <MobileBarSpacer />
    </main>
  );
}
