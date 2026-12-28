import FlightPlanning from "@/components/flight-details/FlightPlanning";
import type { Metadata } from "next";
import FareList from "@/components/flights/FareList";
import AirlinesPanel from "@/components/flights-page/AirlinesPanel";
import CabinClasses from "@/components/flights-page/CabinClasses";
import ExploreDestinations from "@/components/flights-page/ExploreDestinations";
import FeaturedFares from "@/components/flights-page/FeaturedFares";
import FeatureStrip from "@/components/flights-page/FeatureStrip";
import FlightsHero from "@/components/flights-page/FlightsHero";
import JourneySplit from "@/components/flights-page/JourneySplit";
import RegionTiles from "@/components/flights-page/RegionTiles";
import RouteMap from "@/components/flights-page/RouteMap";
import WindowBand from "@/components/flights-page/WindowBand";
import NeedAHand from "@/components/home/NeedAHand";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { routes } from "@/config/site";
import { regionOf, regions } from "@/data/airports";
import { formatGBP } from "@/lib/format";
import { getLiveOffers } from "@/lib/offers";
import { breadcrumbLd, openGraphFor } from "@/lib/seo";
import { airportByCode } from "@/lib/search";
import { jsonLd } from "@/lib/utils";

export const metadata: Metadata = {
  title: "UK Flights to Africa & Worldwide: Compare Fares",
  description:
    "Compare fares from UK airports to Lagos, Accra, Nairobi, Johannesburg, Dubai and worldwide. Get a free, no-obligation quote.",
  alternates: { canonical: "/flights" },
  openGraph: openGraphFor("/flights"),
};

/**
 * Flights page: light hero + search → region tiles → photo fare cards → cabins (ticket types) →
 * route map (navy) → airlines → visiting family + steps → destinations beyond Africa → service
 * strip → window-seat CTA band → the full, filterable fare list (#all-fares) → help CTA.
 */
export default async function FlightsPage() {
  const offers = await getLiveOffers(); // cheapest first

  // "from £X" only from supplier-verified prices; a region tile shows whenever the region has routes.
  const lowest = (list: typeof offers) => {
    const prices = list.map((o) => o.priceGBP).filter((n): n is number => n != null);
    return prices.length ? formatGBP(Math.min(...prices)) : undefined;
  };
  const inRegion = (r: (typeof regions)[number]) => offers.filter((o) => regionOf(airportByCode(o.to)) === r);
  const regionItems = [
    { region: "all" as const, label: "All destinations", from: lowest(offers) },
    ...regions
      .filter((r) => inRegion(r).length > 0)
      .map((r) => ({ region: r, label: r === "Americas" ? "USA & Canada" : r, from: lowest(inRegion(r)) })),
  ];
  const airlines = [...new Set(offers.map((o) => o.airline))].sort((a, b) => a.localeCompare(b));
  const priced = offers.some((o) => o.priceGBP != null);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: "Flights", path: "/flights" }]))}
      />

      <FlightsHero />

      <div className="container-site pb-4 pt-8">
        <RegionTiles items={regionItems} />
      </div>

      <FeaturedFares offers={offers} />
      <CabinClasses />
      <RouteMap offers={offers} />
      <AirlinesPanel airlines={airlines} />
      <JourneySplit />
      <FlightPlanning href="#flights-quote" />
      <ExploreDestinations />
      <FeatureStrip />
      <WindowBand />

      {/* Full list: region / destination / stops filters and sort (FareList). */}
      <section id="all-fares" aria-labelledby="fares-title" className="scroll-mt-20 bg-mist py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading
            id="fares-title"
            eyebrow={priced ? "Fares from" : "Routes"}
            title={priced ? "All starting-from fares" : "All popular routes"}
            intro={
              priced
                ? "Filter by region, destination or stops. Every price is a starting-from fare: we confirm it for your dates."
                : "Filter by region, destination or stops, then ask us to check fares for your dates."
            }
            action={<SectionCta href={routes.quote}>Get a free quote</SectionCta>}
          />
          <FareList offers={offers} destinationFilter />
        </div>
      </section>

      <NeedAHand />
    </main>
  );
}
