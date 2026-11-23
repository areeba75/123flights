import { SearchX } from "lucide-react";
import FareCard from "@/components/flights/FareCard";
import SampleNotice from "@/components/flights/SampleNotice";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { routes } from "@/config/site";
import type { AirlineGuide } from "@/data/airline-guides";
import { toFareCard } from "@/lib/fare-card";
import { getLiveOffers } from "@/lib/offers";
import QuoteScrollButton from "./QuoteScrollButton";

/**
 * Live (unexpired) offers whose `airline` exactly matches this airline's name, cheapest per route.
 * No match = a helpful empty state with a quote CTA, never borrowed or invented fares.
 */
export default async function AirlineOffers({ airline, formId }: { airline: AirlineGuide; formId: string }) {
  const seen = new Set<string>();
  const fares = (await getLiveOffers())
    .filter((o) => o.airline === airline.name)
    .sort((a, b) => a.priceGBP - b.priceGBP)
    .filter((o) => {
      const key = `${o.from}-${o.to}-${o.cabin}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 3)
    .map(toFareCard);

  return (
    <section aria-labelledby="offers-title" className="bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="offers-title"
          eyebrow="Indicative fares"
          title={`Recently checked ${airline.shortName} fares`}
          intro="Fares our team has seen recently. Prices change often, so we confirm the current fare for your dates."
          action={
            <SectionCta href={routes.flights} variant="outline">
              See all flights
            </SectionCta>
          }
        />
        {fares.length > 0 ? (
          <>
            <div className="mb-6">
              <SampleNotice />
            </div>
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
                  We only show fares our team has checked recently. Tell us your route and dates and we&apos;ll look up current {airline.shortName}{" "}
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
