import { ExternalLink, Luggage, Tags } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import type { AirlineGuide } from "@/data/airline-guides";
import QuoteScrollButton from "./QuoteScrollButton";

/**
 * "Know your fare before you fly": the airline's own fare family names (as published) and general,
 * verified baggage points, plus a link to the official baggage page. Never one generic allowance table:
 * allowances depend on route, cabin, fare and operating carrier, so exact figures come with the quote.
 */
export default function AirlineFares({ airline, formId }: { airline: AirlineGuide; formId: string }) {
  const { fares } = airline;
  return (
    <section aria-labelledby="fares-title" className="bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="fares-title"
          eyebrow="Fares & baggage"
          title="Know your fare before you fly"
          intro={fares.intro}
          action={
            <QuoteScrollButton targetId={formId} className="px-6 text-sm">
              Check my fare options
            </QuoteScrollButton>
          }
        />

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          {fares.brands && fares.brands.length > 0 ? (
            <div className="rounded-3xl border border-line p-5 sm:p-7">
              <p className="flex items-center gap-2 text-sm font-bold text-navy">
                <Tags aria-hidden className="size-5 text-primary" /> {fares.lowCost ? "Fare bundles" : "Fare types"}
              </p>
              <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                {fares.brands.map((b, i) => (
                  <li key={b.name} className="rounded-2xl bg-mist p-4">
                    <p className="flex items-baseline gap-2">
                      <span aria-hidden className="font-display text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-lg text-navy">{b.name}</span>
                    </p>
                    <p className="mt-1 text-sm leading-6 text-muted">{b.text}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-xs leading-5 text-muted">
                Fare names as published by {airline.shortName}. What each includes can vary by route and cabin; your quote states the fare type and its conditions.
              </p>
            </div>
          ) : (
            <div className="rounded-3xl border border-line p-5 sm:p-7">
              <p className="flex items-center gap-2 text-sm font-bold text-navy">
                <Tags aria-hidden className="size-5 text-primary" /> Fare types
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                {airline.shortName} sells several fare levels with different change, refund and baggage rules. We tell you which fare we have quoted
                and what it includes before you decide.
              </p>
            </div>
          )}

          <div className="rounded-3xl bg-navy p-5 text-white sm:p-7">
            <p className="flex items-center gap-2 text-sm font-bold">
              <Luggage aria-hidden className="size-5 text-accent" /> Baggage
            </p>
            <ul className="mt-4 grid gap-3 text-sm leading-6 text-white/85">
              {fares.baggage.map((b) => (
                <li key={b.slice(0, 30)} className="flex gap-2.5">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-green" />
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-white/15 pt-4 text-sm leading-6 text-white/85">
              Your confirmed baggage allowance depends on the route and fare selected. Our team can check the details before booking.
            </p>
            {fares.baggageUrl && (
              <a
                href={fares.baggageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent hover:text-white"
              >
                {airline.shortName} baggage policy <ExternalLink aria-hidden className="size-4" />
                <span className="sr-only">(opens the airline&apos;s website in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
