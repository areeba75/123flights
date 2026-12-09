import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import AlternativeFlights from "@/components/flight-details/AlternativeFlights";
import Baggage from "@/components/flight-details/Baggage";
import DestinationBand from "@/components/flight-details/DestinationBand";
import EnquirySection from "@/components/flight-details/EnquirySection";
import FareDetails from "@/components/flight-details/FareDetails";
import FlexibleOptions from "@/components/flight-details/FlexibleOptions";
import FareConditions from "@/components/flight-details/FareConditions";
import FlightFaqs from "@/components/flight-details/FlightFaqs";
import FlightHero from "@/components/flight-details/FlightHero";
import FlightOverview from "@/components/flight-details/FlightOverview";
import HowItWorks from "@/components/flight-details/HowItWorks";
import TravelExperts from "@/components/flight-details/TravelExperts";
import Itinerary from "@/components/flight-details/Itinerary";
import RouteInfo from "@/components/flight-details/RouteInfo";
import QuoteActions, { MobileBarSpacer, type FareState } from "@/components/flight-details/QuoteActions";
import CabinClasses from "@/components/flights-page/CabinClasses";
import { routes } from "@/config/site";
import { countryForAirport } from "@/data/countries";
import { ukAirports } from "@/data/airports";
import { airportLabel } from "@/data/airports";
import type { Offer } from "@/data/offers";
import { cabinLabel, formatDate, formatGBP, tripLabel } from "@/lib/format";
import { destinationPhoto } from "@/lib/destinations";
import { getAllOfferIds, getLiveOffers, getOfferById } from "@/lib/offers";
import { airportByCode } from "@/lib/search";
import { openGraphFor } from "@/lib/seo";
import { allOfferSlugs, offerIdFromSlug, offerPath } from "@/lib/offer-slug";

/**
 * The [offerId] segment holds the readable SLUG (src/lib/offer-slug.ts), e.g. london-heathrow-to-accra-british-airways-
 * economy-return. Old id URLs (/flights/lhr-acc-01) 308-redirect to it in src/proxy.ts; an id still resolves here too.
 * Prerender every known record (any status); unknown slugs get a real 404 from Proxy.
 */
export async function generateStaticParams() {
  await getAllOfferIds(); // keeps the cached offer list warm for the build
  return allOfferSlugs().map((offerId) => ({ offerId }));
}

/** Offer id from the URL segment: a slug, or (legacy) the id itself. */
const idFromParam = (param: string) => offerIdFromSlug(decodeURIComponent(param)) ?? param;

/** "London Heathrow" for London airports, otherwise the city. */
const placeOf = (code: string) => {
  const a = airportByCode(code);
  return a ? (a.city === "London" && a.name !== a.city ? `${a.city} ${a.name}` : a.city) : code;
};

const cityOf = (code: string) => airportByCode(code)?.city ?? code;
const labelOf = (code: string) => {
  const a = airportByCode(code);
  return a ? airportLabel(a) : code;
};

export async function generateMetadata({ params }: PageProps<"/flights/[offerId]">): Promise<Metadata> {
  const { offerId } = await params;
  const found = await getOfferById(idFromParam(offerId));
  if (!found) return { title: "Flight not found", robots: { index: false, follow: true } };
  const { offer, status } = found;
  const from = cityOf(offer.from);
  const to = cityOf(offer.to);
  // Unique per page (route + airline), ≤ 60 characters with " | 123Flights"; shorter fallbacks for long airline names.
  const titles = [
    `${placeOf(offer.from)} to ${to} with ${offer.airline}`,
    `${from} to ${to} with ${offer.airline}`,
    `Flights from ${from} to ${to}: Flight Details`,
  ];
  return {
    title: titles.find((t) => t.length + " | 123Flights".length <= 60) ?? titles[titles.length - 1],
    description: `${offer.airline} ${tripLabel[offer.trip].toLowerCase()} flights from ${labelOf(offer.from)} to ${to}: times, baggage and fare conditions. ${status === "live" && offer.priceGBP != null ? `Fares from ${formatGBP(offer.priceGBP)} per person.` : "Get a free quote for your dates."}`,
    alternates: { canonical: offerPath(offer) },
    openGraph: openGraphFor(offerPath(offer)),
    // Fares expire and change daily: keep these out of the index (docs/SEO.md). Links are still followed.
    robots: { index: false, follow: true },
  };
}

export default async function FlightDetailsPage({ params }: PageProps<"/flights/[offerId]">) {
  const { offerId } = await params;
  const found = await getOfferById(idFromParam(offerId));
  if (!found) notFound();
  const { offer, status } = found;
  // A record that fails the data checks (e.g. a cabin the airline doesn't sell) is not shown as a flight: send the
  // visitor to the quote form for the same route instead (no cabin claim carried over).
  if (status === "withdrawn") redirect(`${routes.quote}?from=${offer.from}&to=${offer.to}&trip=${offer.trip}`);
  const state: FareState = status === "live" ? "fare" : status === "expired" ? "expired" : "quote";

  const fromCity = cityOf(offer.from);
  const toCity = cityOf(offer.to);
  const outboundDate = offer.itinerary?.outbound.segments[0]?.depart;
  const photo = destinationPhoto(offer.to);
  const image = photo.src;

  // Other live fares to the same place: only for an EXPIRED fare (client, 25 Nov 2026), as its way forward.
  const alternatives: Offer[] = status !== "expired" ? [] : (await getLiveOffers()).filter((o) => o.to === offer.to && o.id !== offer.id && o.fareShown).slice(0, 3);

  const summary = {
    routeLabel: `${labelOf(offer.from).replace(/ \([A-Z]{3}\)$/, "")} → ${toCity}`,
    tripLabel: tripLabel[offer.trip],
    cabinLabel: cabinLabel[offer.cabin],
    airline: offer.airline,
    priceGBP: offer.priceGBP,
    taxesIncluded: offer.taxesIncluded,
    state,
    image,
    toCity,
  };
  const known = {
    offerId: offer.fareShown ? offer.id : undefined,
    airline: offer.airline,
    trip: offer.trip,
    cabin: offer.cabin,
    fromLabel: labelOf(offer.from),
    toLabel: labelOf(offer.to),
    depart: outboundDate?.slice(0, 10),
    ret: offer.itinerary?.inbound?.segments[0]?.depart?.slice(0, 10),
    travelWindow: offer.travelFrom && offer.travelTo ? `${formatDate(offer.travelFrom)} – ${formatDate(offer.travelTo)}` : undefined,
  };

  const hasCountry = Boolean(countryForAirport(offer.to));
  // Other UK airports for "Alternative departure airports" (real airport list, not a fare claim).
  const otherAirports = ukAirports.filter((a) => a.code !== offer.from).map((a) => (a.city === "London" ? `London ${a.name}` : a.city));
  const cabinHref = (cabin: Offer["cabin"]) => `${routes.quote}?from=${offer.from}&to=${offer.to}&trip=${offer.trip}&cabin=${cabin}`;

  /*
   * Section order (Phase 2 layout):
   *  1 Hero + summary  2 Overview + sticky quote card  3 Fare details  4 Enquiry form
   *  5 How it works  6 Alternatives  6b Flexible options  7 Cabin preferences  8 Route + destination
   *  9 Travel experts (replaces the generic "Need a hand?" CTA on this page)  10 FAQs
   * Backgrounds alternate white / mist / soft blue; every section uses container-site and py-14 sm:py-20.
   */
  return (
    <main className="bg-white">
      {/* 1. Hero and flight summary */}
      <FlightHero offer={offer} state={state} image={image} />

      {/* 2–3. Flight overview + fare details, beside the sticky quote card */}
      <div className="container-site pb-14 pt-8 sm:pb-20">
        {/* Only a verified fare can have expired; a sample/unverified record is never called "expired". */}
        {status === "expired" && (
          <p className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-950">
            <strong>This fare has expired.</strong> The details below are for reference only.{" "}
            {alternatives.length ? "Request a new quote for this route, or see the other fares below." : "Request a new quote for this route."}
          </p>
        )}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="grid min-w-0 gap-12 sm:gap-14">
            <FlightOverview offer={offer} />
            <FareDetails verified={offer.fareShown}>
              <Itinerary offer={offer} />
              <Baggage offer={offer} />
              <FareConditions offer={offer} />
            </FareDetails>
          </div>
          <div id="quote-summary" className="lg:sticky lg:top-24">{/* sidebar shows from lg; the mobile bar lives here too */}
            <QuoteActions summary={summary} flight={known} />
          </div>
        </div>
      </div>

      {/* 4. Prominent enquiry form */}
      <EnquirySection flight={known} routeLabel={`${fromCity} to ${toCity}`} state={state} />

      {/* 5. How your enquiry works */}
      <HowItWorks />

      {/* 6. Other fares to the same destination (expired fares only) */}
      {alternatives.length > 0 && (
        <div className="bg-mist py-14 sm:py-20">
          <div className="container-site">
            <AlternativeFlights offers={alternatives} toCity={toCity} />
          </div>
        </div>
      )}

      {/* 6b. Flexible travel plans: pre-fills the enquiry dialog with what the customer is flexible on */}
      <FlexibleOptions otherAirports={otherAirports} />

      {/* 7. Cabin class preferences (the fare's own cabin is left out) */}
      <CabinClasses
        eyebrow="Cabin preferences"
        title="Prefer a different cabin?"
        intro={`Tell us and we'll check ${fromCity} to ${toCity} in that cabin for your dates.`}
        exclude={offer.cabin}
        hrefFor={cabinHref}
        showAction={false}
        className="bg-white"
      />

      {/* 8. Route and destination information */}
      <div className="bg-mist py-14 sm:py-20">
        <div className={`container-site grid items-stretch gap-6 ${hasCountry ? "lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]" : ""}`}>
          <RouteInfo from={offer.from} to={offer.to} fromCity={fromCity} toCity={toCity} />
          <DestinationBand code={offer.to} city={toCity} image={image} credit={photo.credit} className="min-h-80" />
        </div>
      </div>

      {/* 9. Meet your travel experts (replaces the final "Need a hand?" CTA: same purpose, no extra length) */}
      <TravelExperts route={`${fromCity} to ${toCity}`} />

      {/* 10. FAQs */}
      <div className="bg-white pb-14 sm:pb-20">
        <div className="container-site">
          <div className="mx-auto max-w-4xl">
            <FlightFaqs />
          </div>
        </div>
      </div>

      <MobileBarSpacer />
    </main>
  );
}
