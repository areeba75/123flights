import { Info } from "lucide-react";
import AirlineMark from "@/components/flight-deals/AirlineMark";
import SectionHeading from "@/components/home/SectionHeading";
import { airlineGuideLogo, type AirlineGuide, type RouteKind } from "@/data/airline-guides";
import { airportLabel } from "@/data/airports";
import { airportByCode } from "@/lib/search";
import { cn } from "@/lib/utils";
import RouteQuoteButton from "./RouteQuoteButton";

const kindLabel = (kind: RouteKind, via?: string) =>
  kind === "direct" ? "Direct flight" : kind === "connecting" ? `1 stop via ${airportByCode(via)?.city ?? via}` : "Ask us about this route";

/**
 * Popular routes from the UK. Each card carries the airline's logo plate (AirlineMark: supplied logo, or an
 * IATA-code plate when we have none) and states only what was verified: a direct (nonstop) service the
 * airline operates, a one-stop connection through its hub, or "ask us" when it depends on dates.
 * No schedules, frequencies, durations or prices. The CTA fills the hero form (from + to) and scrolls there.
 */
export default function AirlineRoutes({ airline, formId }: { airline: AirlineGuide; formId: string }) {
  const logo = airlineGuideLogo(airline);
  return (
    <section id="routes" aria-labelledby="routes-title" className="scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading id="routes-title" eyebrow="Popular routes from the UK" title={airline.routesTitle} intro={airline.routesIntro} />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {airline.routes.map((r) => {
            const from = airportByCode(r.from);
            const to = airportByCode(r.to);
            return (
              <li
                key={`${r.from}-${r.to}`}
                className="flex flex-col rounded-2xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-lg hover:shadow-navy/5"
              >
                <div className="flex items-start justify-between gap-3">
                  <AirlineMark logo={logo} iata={airline.iata} size="sm" className="h-12 w-36 px-2.5" />
                  <div className="flex flex-col items-end gap-1.5 text-right">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-bold",
                        r.kind === "direct" && "bg-green/25 text-green-strong",
                        r.kind === "connecting" && "bg-accent-soft text-primary-strong",
                        r.kind === "confirm" && "bg-mist text-muted",
                      )}
                    >
                      {kindLabel(r.kind, r.via)}
                    </span>
                    <span className="text-xs font-medium text-muted">{r.country}</span>
                  </div>
                </div>
                <p aria-hidden className="mt-4 flex items-center gap-2 font-display text-2xl tracking-wide text-navy">
                  {r.from}
                  <span className="h-px flex-1 border-t border-dashed border-navy/25" />
                  {r.via && r.kind === "connecting" && (
                    <>
                      <span className="text-sm text-muted">{r.via}</span>
                      <span className="h-px flex-1 border-t border-dashed border-navy/25" />
                    </>
                  )}
                  {r.to}
                </p>
                <h3 className="mt-1 text-base font-semibold text-navy">
                  {from?.city ?? r.from} to {r.city}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{r.line}</p>
                <div className="mt-auto pt-4">
                  <RouteQuoteButton
                    from={from ? airportLabel(from) : undefined}
                    to={to ? airportLabel(to) : `${r.city} (${r.to})`}
                    city={r.city}
                    targetId={formId}
                  />
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 flex max-w-3xl gap-2 text-xs leading-5 text-muted">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
          Routes shown are examples to ask about, not a timetable. Schedules change by season, so our team confirms which {airline.shortName}{" "}
          flights, connections and fares are available for your dates before quoting.
        </p>
      </div>
    </section>
  );
}
