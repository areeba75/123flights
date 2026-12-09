import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import AirlineMark from "@/components/flight-deals/AirlineMark";
import { routes, siteConfig } from "@/config/site";
import { airlineGuideBySlug, airlineGuideLogo, airlineGuidePath, type AirlineGuide } from "@/data/airline-guides";
import { AccentRule } from "./AirlineHero";
import QuoteScrollButton from "./QuoteScrollButton";

/**
 * Closing CTA: "Ready to fly with <airline>?" (scrolls to the hero form, keeping its values; the form is
 * already noted with the preferred airline) + call. Below it, related airline guides for onward browsing.
 */
export default function AirlineFinalCta({ airline, formId }: { airline: AirlineGuide; formId: string }) {
  const { phone, phoneIntl } = siteConfig.contact;
  const related = airline.related.map((s) => airlineGuideBySlug(s)).filter((a): a is AirlineGuide => !!a);

  return (
    <section aria-labelledby="airline-cta-title" className="bg-white py-14 sm:py-20">
      <div className="container-site">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-9 text-white sm:px-10 sm:py-12">
          {/* Decorative watermark: letters come from CSS (::before), so they are not text content (WCAG 1.4.3
              decoration; keeps automated contrast checks meaningful). Looks identical. */}
          <span
            aria-hidden
            data-watermark={airline.hub.code}
            className="pointer-events-none absolute -bottom-10 -right-2 -z-10 font-display text-[9rem] leading-none text-white/[0.05] before:content-[attr(data-watermark)] sm:text-[12rem]"
          />
          <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10">
            <div>
              <AccentRule colours={airline.accent} className="w-16" />
              <h2 id="airline-cta-title" className="mt-4 max-w-xl text-balance font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
                Ready to fly with {airline.name}?
              </h2>
              <p className="mt-3 max-w-lg text-base leading-7 text-white/80">
                Share your travel dates and destination, and our team can help you explore available {airline.shortName} flight options.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <QuoteScrollButton targetId={formId} className="text-sm">
                Get my flight quote
              </QuoteScrollButton>
              <a
                href={`tel:${phoneIntl}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-accent px-6 text-sm font-bold text-accent transition-colors hover:bg-white/10"
              >
                <Phone aria-hidden className="size-4" /> Speak to our team<span className="sr-only"> on {phone}</span>
              </a>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <nav aria-labelledby="related-title" className="mt-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="related-title" className="font-display text-2xl text-navy">
                Compare other airlines
              </h2>
              <Link href={routes.deals} className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary hover:text-primary-strong">
                View all airlines <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={airlineGuidePath(r)}
                    className="group flex min-h-16 items-center gap-3 rounded-2xl border border-line p-3 transition-colors hover:border-primary/40 hover:bg-mist"
                  >
                    <AirlineMark logo={airlineGuideLogo(r)} iata={r.iata} size="sm" />
                    <span className="min-w-0">
                      <span className="block truncate font-semibold text-navy group-hover:text-primary">{r.name}</span>
                      <span className="block truncate text-xs text-muted">{r.menuLine}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
