import Image from "next/image";
import Link from "next/link";
import { ArrowDown, BadgeCheck, ChevronRight, Headset, Phone, Plane } from "lucide-react";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import AirlineMark from "@/components/flight-deals/AirlineMark";
import { routes, siteConfig } from "@/config/site";
import { airlineGuideLogo, type AirlineGuide } from "@/data/airline-guides";
import QuoteScrollButton from "./QuoteScrollButton";

export const AIRLINE_QUOTE_ID = "airline-quote";

/** Thin multi-colour rule in the airline's brand colours (decoration only, never text). */
export function AccentRule({ colours, className }: { colours: string[]; className?: string }) {
  return (
    <span aria-hidden className={`inline-flex h-1 w-12 overflow-hidden rounded-full ${className ?? ""}`}>
      {colours.map((c) => (
        <span key={c} className="flex-1" style={{ backgroundColor: c }} />
      ))}
    </span>
  );
}

/** "UK → hub → onward" strip (illustrative, from the airline's hub only; no schedule claims). */
function JourneyStrip({ stops }: { stops: NonNullable<AirlineGuide["journey"]> }) {
  return (
    <div className="rounded-2xl bg-white/95 p-3.5 shadow-xl shadow-navy/15 backdrop-blur sm:p-4">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">How the journey works</p>
      <ol className="mt-2 flex items-center gap-1.5 sm:gap-2">
        {stops.map((s, i) => (
          <li key={s.code} className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            {i > 0 && (
              <span aria-hidden className="flex items-center gap-1 text-primary">
                <span className="h-0 w-2 border-t-2 border-dashed border-primary/40 sm:w-4" />
                <Plane className="size-3.5 fill-primary" />
                <span className="h-0 w-2 border-t-2 border-dashed border-primary/40 sm:w-4" />
              </span>
            )}
            <span className="min-w-0 leading-tight">
              <span className="block font-display text-base text-navy sm:text-lg">{s.code}</span>
              <span className="block whitespace-nowrap text-xs text-muted">{s.label}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Airline guide hero: breadcrumb, airline identity, H1, two CTAs, a framed aircraft photo of THIS airline,
 * and the existing flight EnquiryForm in a sticky side card. The form is pre-noted with the preferred
 * airline (hidden note, like ?airline= on /request-a-quote), so the enquiry email names it.
 */
export default function AirlineHero({ airline }: { airline: AirlineGuide }) {
  const { phone, phoneIntl } = siteConfig.contact;
  const { hero, hub, name, shortName, article } = airline;
  const logo = airlineGuideLogo(airline);

  return (
    <section aria-labelledby="airline-title" className="relative isolate overflow-hidden bg-gradient-to-b from-white via-white to-mist">
      <div className="container-site pb-12 pt-4 sm:pb-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center hover:text-navy">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="size-3.5" />
            </li>
            <li>
              <Link href={routes.deals} className="inline-flex min-h-11 items-center hover:text-navy">
                Airlines
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="font-semibold text-navy">
              {name}
            </li>
          </ol>
        </nav>

        <div className="mt-3 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-12">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-4">
              <AirlineMark logo={logo} iata={airline.iata} />
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                <AccentRule colours={airline.accent} />
                Airline guide · United Kingdom
              </p>
            </div>
            <h1 id="airline-title" className="mt-5 text-balance font-display text-4xl leading-[1.05] text-navy sm:text-5xl lg:text-6xl">
              {hero.heading}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg">{hero.intro}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <QuoteScrollButton targetId={AIRLINE_QUOTE_ID} className="px-6 text-sm">
                Get {article} {shortName} quote
              </QuoteScrollButton>
              <a
                href="#routes"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary bg-white px-6 text-sm font-bold text-primary transition-colors hover:bg-accent-soft"
              >
                Explore routes <ArrowDown aria-hidden className="size-4" />
              </a>
            </div>

            <div className="relative mt-8 pb-6 sm:pb-8">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-accent-soft shadow-2xl shadow-navy/15 ring-1 ring-line">
                <Image
                  src={hero.image.src}
                  alt={hero.image.alt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1280px) 40rem, (min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-navy shadow-md">
                  <span aria-hidden className="size-2 rounded-full" style={{ backgroundColor: airline.accent[0] }} />
                  Hub: {hub.city} ({hub.code})
                </span>
              </div>
              {airline.journey && (
                <div className="absolute bottom-0 left-4 max-w-[calc(100%-2rem)] sm:max-w-[62%]">
                  <JourneyStrip stops={airline.journey} />
                </div>
              )}
            </div>
          </div>

          <div id={AIRLINE_QUOTE_ID} className="min-w-0 scroll-mt-24 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-white p-5 shadow-2xl shadow-navy/10 ring-1 ring-line sm:p-6">
              <EnquiryForm
                tone="light"
                layout="compact"
                dense
                defaultValues={{ notes: `Preferred airline: ${name}` }}
                cabinHint={`Cabins vary by route and aircraft. We confirm what ${shortName} offers for your dates.`}
                className="border-0 bg-transparent p-0 shadow-none sm:p-0"
                heading={
                  <div className="mb-4">
                    <h2 className="font-display text-2xl leading-tight text-navy">Get my flight quote</h2>
                    <p className="mt-1 text-sm leading-5 text-muted">
                      Tell us your route and dates. We&apos;ll check {shortName} first and compare other options for you.
                    </p>
                  </div>
                }
              />
            </div>
            <ul className="mt-4 grid gap-2 px-1 text-sm text-navy">
              <li className="flex items-center gap-2">
                <Headset aria-hidden className="size-4 text-primary" /> London-based travel team
              </li>
              <li className="flex items-center gap-2">
                <BadgeCheck aria-hidden className="size-4 text-primary" /> Free, no-obligation quotes
              </li>
              <li>
                <a href={`tel:${phoneIntl}`} className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-primary">
                  <Phone aria-hidden className="size-4 text-primary" /> Prefer to talk? {phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-xs leading-5 text-muted">
          123Flights is an independent UK travel agency. We are not affiliated with, or endorsed by, {name}; its name, logo and aircraft
          images are used only to identify the airline. Fares and availability are confirmed by our travel team when we quote.
        </p>
      </div>
    </section>
  );
}
