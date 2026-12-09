import { SearchX } from "lucide-react";
import FareCard from "@/components/flights/FareCard";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { routes } from "@/config/site";
import type { AirlineGuide } from "@/data/airline-guides";
import { toFareCard } from "@/lib/fare-card";
import { byPrice, getLiveOffers } from "@/lib/offers";
import QuoteScrollButton from "./QuoteScrollButton";

/**
 * Live (unexpired) offers whose `airline` exactly matches this airline's name, cheapest per route.
 * No match = a helpful empty state with a quote CTA, never borrowed or invented fares.
 */
export default async function AirlineOffers({ airline, formId }: { airline: AirlineGuide; formId: string }) {
  const seen = new Set<string>();
  const fares = (await getLiveOffers())
    .filter((o) => o.airline === airline.name)
    .sort(byPrice)
    .filter((o) => {
      const key = `${o.from}-${o.to}-${o.cabin}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 3)
    .map(toFareCard);
  // Prices only from supplier-verified fares; otherwise these are route cards with a quote CTA.
  const priced = fares.some((f) => f.price);

  return (
    <section aria-labelledby="offers-title" className="bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="offers-title"
          eyebrow={priced ? "Fares from" : "Popular routes"}
          title={priced ? `${airline.shortName} starting-from fares` : `Popular ${airline.shortName} routes from the UK`}
          intro={
            priced
              ? "Starting-from fares per person. Prices change often, so we confirm the current fare for your dates."
              : `Tell us your dates and we'll check ${airline.shortName} fares on these routes for you.`
          }
          action={
            <SectionCta href={routes.flights} variant="outline">
              See all flights
            </SectionCta>
          }
        />
        {fares.length > 0 ? (
          <>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {fares.map((f) => (
                <FareCard key={f.id} fare={f} as="li" />
              ))}
            </ul>
          </>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-3xl border border-dashed border-navy/20 bg-mist p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex gap-4">
              <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-primary">
                <SearchX className="size-6" />
              </span>
              <div>
                <p className="font-display text-xl text-navy">No {airline.shortName} fares listed right now</p>
                <p className="mt-1 max-w-xl text-sm leading-6 text-muted">
                  We only show starting-from fares that have not expired. Tell us your route and dates and we&apos;ll look up current {airline.shortName}{" "}
                  options for you.
                </p>
              </div>
            </div>
            <QuoteScrollButton targetId={formId} className="shrink-0 px-6 text-sm">
              Request {airline.article} {airline.shortName} fare
            </QuoteScrollButton>
          </div>
        )}
      </div>
    </section>
  );
}
