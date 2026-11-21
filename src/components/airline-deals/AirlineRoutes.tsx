import Image from "next/image";
import { Info } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import { airportLabel } from "@/data/airports";
import type { AirlineDeal } from "@/data/airline-deals";
import type { Offer } from "@/data/offers";
import { formatDate, formatGBP } from "@/lib/format";
import { airportByCode } from "@/lib/search";
import RouteQuoteButton from "./RouteQuoteButton";

/**
 * Airline route cards ("postcards"): destinations to enquire about with this airline.
 * A card shows a price ONLY when `offers` holds a live fare whose airline exactly matches the airline
 * name for that destination, with the indicative / per person / last-checked line (rule 1).
 * Otherwise it is an enquiry card ("Price on request"). No schedules, direct-flight or availability
 * claims. "Get flight quote" fills the hero form's destination and scrolls to it.
 */
export default function AirlineRoutes({ airline, offers, formId }: { airline: AirlineDeal; offers: Offer[]; formId: string }) {
  const cards = airline.routes.map((r) => {
    const a = airportByCode(r.code);
    const fares = offers.filter((o) => o.airline === airline.name && o.to === r.code);
    const fare = fares.length ? fares.reduce((min, o) => (o.priceGBP < min.priceGBP ? o : min)) : undefined;
    return { ...r, city: a?.city ?? r.code, country: a?.country ?? "", label: a ? airportLabel(a) : r.code, fare };
  });

  return (
    <section aria-labelledby="airline-routes-title" className="bg-gradient-to-b from-accent-soft/50 via-white to-white py-10 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="airline-routes-title"
          eyebrow="Destinations to ask about"
          title={`Discover more of Africa with ${airline.name}`}
          intro={`Pick a city to start your quote. We'll check ${airline.name} and other options for your dates.`}
        />

        {/* Phones: 2-column mini cards (photo on top). From sm: horizontal "postcards", 2 then 3 columns. */}
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {cards.map((c) => (
            <li
              key={c.code}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-line sm:flex-row transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-navy/10 motion-reduce:transition-none"
            >
              {/* Photo, or a designed tile when there is no verified photo of the place */}
              <div className="relative h-20 w-full shrink-0 overflow-hidden sm:h-auto sm:w-32">
                {c.image ? (
                  <Image
                    src={c.image}
                    alt={c.alt ?? ""}
                    fill
                    sizes="8rem"
                    className="object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none"
                  />
                ) : (
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-primary to-navy">
                    <svg viewBox="0 0 100 140" fill="none" className="absolute inset-0 size-full opacity-40">
                      <path d="M-10 120 Q 50 20 110 60" stroke="white" strokeWidth="1.5" strokeDasharray="1 6" strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-x-0 bottom-2 text-center font-display text-2xl text-white/90 sm:bottom-3 sm:text-3xl">{c.code}</span>
                  </div>
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
                <p className="flex items-center justify-between gap-2 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs sm:tracking-[0.14em]">
                  {c.country}
                  <span className="rounded-md bg-mist px-1.5 py-0.5 font-display text-xs tracking-normal text-navy">{c.code}</span>
                </p>
                <h3 className="mt-1 font-display text-lg leading-tight text-navy sm:text-xl">{c.city}</h3>
                <p className="mt-1 line-clamp-2 hidden text-sm leading-5 text-muted sm:block">{c.line}</p>

                <div className="mt-auto flex flex-col gap-1.5 pt-1.5 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-x-3 sm:pt-3">
                  {c.fare ? (
                    <p className="text-xs leading-tight text-muted">
                      From <span className="font-display text-lg text-navy">{formatGBP(c.fare.priceGBP)}</span> pp
                      <span className="block">Indicative · checked {formatDate(c.fare.lastChecked)}</span>
                    </p>
                  ) : (
                    <p className="text-xs font-semibold text-muted">Price on request</p>
                  )}
                  <RouteQuoteButton to={c.label} city={c.city} targetId={formId} />
                </div>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 flex max-w-3xl gap-2 text-xs leading-5 text-muted">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
          These are destinations you can ask us about, not a timetable. Our travel agents check which {airline.name} connections and
          fares are available for your dates before quoting.
        </p>
      </div>
    </section>
  );
}
