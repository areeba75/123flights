import { Plane } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import type { AirlineGuide, RouteKind } from "@/data/airline-guides";
import { airportLabel } from "@/data/airports";
import { airportByCode } from "@/lib/search";
import { cn } from "@/lib/utils";
import RouteQuoteButton from "./RouteQuoteButton";

const kindLabel = (kind: RouteKind, via?: string) =>
  kind === "direct" ? "Nonstop" : kind === "connecting" ? `Via ${airportByCode(via)?.city ?? via}` : "Check route";

/**
 * First-row route tickets keep quotes within reach. More routes expand into the same grid.
 */
export default function AirlineRoutes({ airline, formId }: { airline: AirlineGuide; formId: string }) {
  const visibleCount = 6;
  const moreRoutes = airline.routes.slice(visibleCount);
  const renderRoute = (r: AirlineGuide["routes"][number]) => {
    const from = airportByCode(r.from);
    const to = airportByCode(r.to);
    const via = r.kind === "connecting" ? r.via : undefined;
    const direct = r.kind === "direct";
    return (
      <li key={`${r.from}-${r.to}`} className="group relative flex min-w-0 flex-col rounded-2xl border border-primary/20 bg-white shadow-md shadow-navy/10 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-lg motion-reduce:hover:translate-y-0 sm:flex-row">
        <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-t-2xl bg-gradient-to-br from-accent-soft via-white to-white sm:rounded-l-2xl sm:rounded-tr-none">
          <span aria-hidden className="h-1.5 bg-gradient-to-r from-primary via-cyan to-green sm:absolute sm:inset-y-0 sm:left-0 sm:h-auto sm:w-1.5 sm:bg-gradient-to-b" />
          <div className="flex flex-col gap-4 px-5 py-5 sm:pl-7">
            <div aria-hidden className="flex items-center justify-between text-[0.65rem] font-bold uppercase tracking-[0.18em] text-primary-strong">
              <span>Flight enquiry</span>
              <span className="text-muted">{airline.shortName} · {airline.iata}</span>
            </div>

            <div aria-hidden className="flex items-center gap-3 text-navy">
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-muted">From</p>
                <p className="font-display text-4xl leading-none">{r.from}</p>
                <p className="mt-1 text-xs text-muted">{from?.city ?? r.from}</p>
              </div>
              <span className="flex flex-1 items-center text-primary">
                <span className="size-2 shrink-0 rounded-full border-2 border-primary" />
                <span className="h-px flex-1 border-t-2 border-dashed border-primary/40" />
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-sm shadow-primary/30">
                  <Plane className="size-4 rotate-45" />
                </span>
                <span className="h-px flex-1 border-t-2 border-dashed border-primary/40" />
                <span className="size-2 shrink-0 rounded-full bg-primary" />
              </span>
              <div className="text-right">
                <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-muted">To</p>
                <p className="font-display text-4xl leading-none">{r.to}</p>
                <p className="mt-1 text-xs text-muted">{r.city}</p>
              </div>
            </div>
            <h3 className="sr-only">{from?.city ?? r.from} to {r.city}</h3>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-dashed border-primary/20 pt-3">
              <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold", direct ? "bg-green/25 text-green-strong" : "bg-white text-primary-strong ring-1 ring-primary/25")}>
                {kindLabel(r.kind, via)}
              </span>
              {r.line && <p className="min-w-0 flex-1 text-sm leading-5 text-muted">{r.line}</p>}
            </div>
          </div>
        </div>

        {/* Perforation: horizontal on phones, vertical from sm, with a notch cut into each end. */}
        <div aria-hidden className="relative h-0 border-t-2 border-dashed border-primary/30 sm:h-auto sm:w-0 sm:border-l-2 sm:border-t-0">
          <span className="absolute -left-3 -top-3 size-6 rounded-full border border-primary/20 bg-white [clip-path:inset(0_0_0_50%)] sm:[clip-path:inset(50%_0_0_0)]" />
          <span className="absolute -right-3 -top-3 size-6 rounded-full border border-primary/20 bg-white [clip-path:inset(0_50%_0_0)] sm:-bottom-3 sm:left-[-0.75rem] sm:right-auto sm:top-auto sm:[clip-path:inset(0_0_50%_0)]" />
        </div>

        {/* Stub: barcode flourish + the quote action. */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-b-2xl bg-mist/60 px-5 py-4 sm:w-48 sm:shrink-0 sm:rounded-b-none sm:rounded-r-2xl sm:px-4">
          <span
            aria-hidden
            className="hidden h-8 w-full max-w-28 opacity-40 sm:block"
            style={{ backgroundImage: "repeating-linear-gradient(90deg, var(--color-navy) 0 2px, transparent 2px 4px, var(--color-navy) 4px 5px, transparent 5px 9px, var(--color-navy) 9px 12px, transparent 12px 14px)" }}
          />
          <RouteQuoteButton
            from={from ? airportLabel(from) : undefined}
            to={to ? airportLabel(to) : `${r.city} (${r.to})`}
            city={r.city}
            targetId={formId}
          />
        </div>
      </li>
    );
  };

  return (
    <section id="routes" aria-labelledby="routes-title" className="scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading id="routes-title" eyebrow="From the UK" title="Popular routes" />
        <ul className="grid gap-4 lg:grid-cols-2">
          {airline.routes.slice(0, visibleCount).map(renderRoute)}
        </ul>
        {moreRoutes.length > 0 && (
          <details className="mt-4 rounded-2xl border border-line bg-mist">
            <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-bold text-primary-strong">Show {moreRoutes.length} more routes</summary>
            <ul className="grid gap-4 px-4 pb-4 lg:grid-cols-2">{moreRoutes.map(renderRoute)}</ul>
          </details>
        )}
        <p className="mt-4 text-xs text-muted">We confirm routes and availability for your dates.</p>
      </div>
    </section>
  );
}
