import { Plane } from "lucide-react";
import CallWhatsApp from "@/components/shared/CallWhatsApp";
import AirlineMark from "@/components/flight-deals/AirlineMark";
import SectionHeading from "@/components/home/SectionHeading";
import { airlineGuideLogo, type AirlineGuide, type RouteKind } from "@/data/airline-guides";
import { airportLabel } from "@/data/airports";
import { airportByCode } from "@/lib/search";
import { cn } from "@/lib/utils";
import RouteQuoteButton from "./RouteQuoteButton";

const kindLabel = (kind: RouteKind, via?: string) =>
  kind === "direct" ? "Nonstop" : kind === "connecting" ? `Via ${airportByCode(via)?.city ?? via}` : "Check route";

/**
 * Route rows (same look as the homepage fare rows): airline plate, route, type, and a stub with quote, call and WhatsApp.
 */
export default function AirlineRoutes({ airline, formId }: { airline: AirlineGuide; formId: string }) {
  const visibleCount = 6;
  const moreRoutes = airline.routes.slice(visibleCount);
  const renderRoute = (r: AirlineGuide["routes"][number]) => {
    const from = airportByCode(r.from);
    const to = airportByCode(r.to);
    const via = r.kind === "connecting" ? r.via : undefined;
    const direct = r.kind === "direct";
    const fromCity = from?.city ?? r.from;
    return (
      <li key={`${r.from}-${r.to}`} className="group relative grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-3 overflow-hidden rounded-2xl border border-line bg-gradient-to-r from-mist to-white pl-1 shadow-sm transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-md focus-within:border-primary sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-4 lg:grid-cols-[9rem_minmax(0,1fr)_17rem]">
        <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan to-green" />
        <AirlineMark logo={airlineGuideLogo(airline)} iata={airline.iata} className="my-3 ml-2 h-14 w-auto sm:ml-4 lg:h-16" />
        <div className="min-w-0 py-4 pr-3">
          <h3 className="font-display text-lg leading-tight tracking-tight text-navy sm:text-xl">
            {fromCity} <span aria-hidden>→</span><span className="sr-only">to</span> {r.city}
          </h3>
          <p aria-hidden className="mt-1.5 flex w-fit items-center gap-1.5 rounded-md bg-accent-soft px-2 py-1 text-xs font-extrabold tracking-wider text-primary-strong">
            {r.from} <Plane className="size-3" /> {r.to}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold", direct ? "bg-green/25 text-green-strong" : "bg-white text-primary-strong ring-1 ring-primary/25")}>
              {kindLabel(r.kind, via)}
            </span>
            {r.line && <p className="min-w-0 flex-1 text-sm leading-5 text-muted">{r.line}</p>}
          </div>
        </div>

        {/* Stub: quote first, then a direct call or WhatsApp. */}
        <div className="col-span-2 grid min-w-0 gap-2 border-t border-dashed border-primary/25 bg-accent-soft/75 px-3 py-3 lg:col-span-1 lg:h-full lg:content-center lg:border-l lg:border-t-0 lg:px-4">
          <RouteQuoteButton
            from={from ? airportLabel(from) : undefined}
            to={to ? airportLabel(to) : `${r.city} (${r.to})`}
            city={r.city}
            targetId={formId}
          />
          <CallWhatsApp topic={`${fromCity} to ${r.city} with ${airline.name}`} />
        </div>
      </li>
    );
  };

  return (
    <section id="routes" aria-labelledby="routes-title" className="scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="container-site">
        <div className="mx-auto max-w-4xl">
        <SectionHeading id="routes-title" eyebrow="From the UK" title="Popular routes" />
        <ul className="grid gap-4">
          {airline.routes.slice(0, visibleCount).map(renderRoute)}
        </ul>
        {moreRoutes.length > 0 && (
          <details className="mt-4 rounded-2xl border border-line bg-mist">
            <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-bold text-primary-strong">Show {moreRoutes.length} more routes</summary>
            <ul className="grid gap-4 px-4 pb-4">{moreRoutes.map(renderRoute)}</ul>
          </details>
        )}
        <p className="mt-4 text-xs text-muted">We confirm routes and availability for your dates.</p>
        </div>
      </div>
    </section>
  );
}
