import { currentEstimates } from "@/lib/route-estimates";
import Link from "next/link";
import { FeaturedFareCard } from "@/components/flights-page/FeaturedFares";
import SectionHeading from "@/components/home/SectionHeading";
import CallWhatsApp from "@/components/shared/CallWhatsApp";
import type { AirlineGuide } from "@/data/airline-guides";
import { airportLabel } from "@/data/airports";
import { explorePhotos } from "@/data/explore-photos";
import { destinationCityPhoto } from "@/lib/destinations";
import { airportByCode } from "@/lib/search";
import RouteQuoteButton from "./RouteQuoteButton";

const extraPhotos: Record<string, string> = {
  KHI: explorePhotos["pakistan/quaid"].src,
  MIA: explorePhotos["united-states/miami"].src,
  ZNZ: explorePhotos["tanzania/stonetown"].src,
};

const grid = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

export default async function AirlineRoutes({ airline, formId }: { airline: AirlineGuide; formId: string }) {
  const prices = await currentEstimates();
  const estimateFor = (r: AirlineGuide["routes"][number]) => prices[`${r.from}-${r.to}`];
  const visibleCount = 6;
  const moreRoutes = airline.routes.slice(visibleCount);
  const renderRoute = (r: AirlineGuide["routes"][number]) => {
    const from = airportByCode(r.from);
    const to = airportByCode(r.to);
    const via = r.kind === "connecting" ? r.via : undefined;
    const badge = r.kind === "direct" ? "Nonstop" : via ? "Connecting" : "Check route";
    // Use the operating airline's aircraft when we have no photo of the city.
    const image = r.to === "DXB" && r.from === "MAN"
      ? explorePhotos["united-arab-emirates/fahidi"].src
      : destinationCityPhoto(r.to)?.src ?? extraPhotos[r.to] ?? airline.hero.image.src;
    return (
      <li key={`${r.from}-${r.to}`} className="min-w-0">
        <FeaturedFareCard
          routeEstimate={estimateFor(r)}
          fare={{ from: r.from, to: r.to, airline: airline.name, via, badge }}
          d={{ city: r.city, country: r.country, image }}
          quoteAction={(className) => (
            <RouteQuoteButton
              className={className}
              from={from ? airportLabel(from) : r.from}
              to={to ? airportLabel(to) : `${r.city} (${r.to})`}
              city={r.city}
              targetId={formId}
            />
          )}
        />
      </li>
    );
  };

  return (
    <section id="routes" aria-labelledby="routes-title" className="scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading id="routes-title" eyebrow="From the UK" title={`Popular routes with ${airline.name}`}
          intro={airline.routes.some(estimateFor) ? "Estimates are based on published economy returns across airlines. Ask us for a quote for your airline and dates." : undefined}
        />
        <ul className={grid}>{airline.routes.slice(0, visibleCount).map(renderRoute)}</ul>
        {moreRoutes.length > 0 && (
          <details className="mt-6 rounded-2xl border border-line bg-mist">
            <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-bold text-primary-strong">Show {moreRoutes.length} more routes</summary>
            <ul className={`${grid} p-4`}>{moreRoutes.map(renderRoute)}</ul>
          </details>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-muted">
            We confirm routes and availability for your dates. <Link href="/image-credits" className="underline">Image credits</Link>
          </p>
          <CallWhatsApp variant="text" topic={`Flights with ${airline.name}`} />
        </div>
      </div>
    </section>
  );
}
