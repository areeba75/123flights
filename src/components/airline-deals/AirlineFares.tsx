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
          eyebrow="Before you book"
          title="Fares & baggage"
          action={
            <QuoteScrollButton targetId={formId} className="px-6 text-sm">
              Check my fare options
            </QuoteScrollButton>
          }
        />

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="rounded-3xl border border-line p-5 sm:p-7">
            <h3 className="flex items-center gap-2 font-display text-xl text-navy">
              <Tags aria-hidden className="size-5 text-primary" /> {fares.lowCost ? "Fare bundles" : "Fare types"}
            </h3>
            {fares.brands && fares.brands.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {fares.brands.map((b) => (
                  <li key={b.name} className="rounded-lg bg-mist px-3 py-2 text-sm font-semibold text-navy">{b.name}</li>
                ))}
              </ul>
            )}
            <details className="mt-3 text-sm">
              <summary className="min-h-11 cursor-pointer py-3 font-bold text-primary-strong">
                {fares.brands?.length ? "Compare fare types" : "How fares differ"}
              </summary>
              <p className="border-t border-line pt-3 leading-6 text-muted">{fares.intro}</p>
              {fares.brands && fares.brands.length > 0 && (
                <dl className="mt-3 divide-y divide-line">
                  {fares.brands.map((b) => (
                    <div key={b.name} className="py-2">
                      <dt className="font-semibold text-navy">{b.name}</dt>
                      <dd className="leading-6 text-muted">{b.text}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </details>
          </div>

          <div className="rounded-3xl bg-navy p-5 text-white sm:p-7">
            <h3 className="flex items-center gap-2 font-display text-xl">
              <Luggage aria-hidden className="size-5 text-accent" /> Baggage
            </h3>
            <p className="mt-2 text-sm text-white/90">We confirm your allowance with your quote.</p>
            <details className="mt-2 text-sm">
              <summary className="min-h-11 cursor-pointer py-3 font-bold text-white">Baggage details</summary>
              <ul className="grid list-disc gap-2 border-t border-white/20 py-3 pl-5 leading-6 text-white/90">
                {fares.baggage.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </details>
            {fares.baggageUrl && (
              <a
                href={fares.baggageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent hover:text-white"
              >
                Official baggage policy <ExternalLink aria-hidden className="size-4" />
                <span className="sr-only">(opens the airline&apos;s website in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
