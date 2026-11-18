import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import { popularRoutes, type PopularRoute } from "@/data/home";
import { routes } from "@/config/site";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import SectionHeading from "./SectionHeading";

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });

function BoardingPass({ route }: { route: PopularRoute }) {
  const { from, to, offer } = route;
  const quoteHref = `${routes.quote}?route=${route.id}`;

  return (
    <StaggerItem lift>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-xl">
        <div className="flex-1 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{to.country}</p>
          <h3 className="mt-3 flex items-center justify-between gap-2 font-display text-4xl">
            <span>
              {from.code}
              <span className="sr-only"> {from.city} to</span>
            </span>
            <span aria-hidden className="flex flex-1 items-center gap-1 px-1">
              <span className="h-px flex-1 border-t border-dashed border-line" />
              <Plane size={18} className="text-sky-strong" />
              <span className="h-px flex-1 border-t border-dashed border-line" />
            </span>
            <span>
              {to.code}
              <span className="sr-only"> {to.city}</span>
            </span>
          </h3>
          <p aria-hidden className="mt-1 flex justify-between text-sm text-muted">
            <span>{from.city}</span>
            <span>{to.city}</span>
          </p>
          <p className="mt-4 text-sm leading-6 text-muted">{route.note}</p>
        </div>

        {/* Tear-off stub */}
        <div className="relative border-t-2 border-dashed border-line bg-mist p-5">
          <span aria-hidden className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-white" />
          <span aria-hidden className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-white" />
          {offer ? (
            <p className="mb-3 text-sm">
              <span className="block text-xs font-semibold text-muted">Indicative fare</span>
              <span className="text-2xl font-bold">{gbp.format(offer.priceGBP)}</span> per person
              <span className="block text-xs text-muted">Last checked {formatDate(offer.lastChecked)}</span>
            </p>
          ) : (
            <p className="mb-3 text-sm text-muted">Fares change daily — ask us for today&apos;s price.</p>
          )}
          <Link
            href={quoteHref}
            className="flex min-h-11 items-center justify-between rounded-lg bg-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-sky-strong"
          >
            {offer ? "Request this fare" : "Get a flight quote"}
            <ArrowRight size={16} aria-hidden />
            <span className="sr-only">
              {" "}
              for {from.city} to {to.city}
            </span>
          </Link>
        </div>
      </article>
    </StaggerItem>
  );
}

export default function PopularRoutes() {
  // TODO(Phase 4): filter offers past `expiresAt` once real offers are added.
  return (
    <section aria-labelledby="routes-title" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="routes-title"
          eyebrow="Popular routes"
          title={<>The journeys our customers <span className="highlight">fly most</span></>}
          intro="Pick a route to request a quote, or use the search above for other dates and airports."
        />
        <StaggerList className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popularRoutes.map((r) => (
            <BoardingPass key={r.id} route={r} />
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
