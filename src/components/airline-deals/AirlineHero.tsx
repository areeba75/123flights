import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, ChevronRight, Headset, Phone, Plane } from "lucide-react";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { siteConfig } from "@/config/site";
import type { AirlineDeal } from "@/data/airline-deals";
import QuoteScrollButton from "./QuoteScrollButton";

export const AIRLINE_QUOTE_ID = "airline-quote";

/** "UK → hub → Africa" route graphic, from the airline's hub only (no route or frequency claims). */
function RouteGraphic({ hub }: { hub: AirlineDeal["hub"] }) {
  const stops = [
    { code: "UK", label: "UK airport" },
    { code: hub.code, label: hub.city },
    { code: "AFRICA", label: "Onward" },
  ];
  return (
    <div className="rounded-2xl bg-white/95 p-3.5 shadow-xl shadow-navy/15 backdrop-blur sm:p-4">
      <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-muted">How the journey works</p>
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
              <span className="block whitespace-nowrap text-[0.6875rem] text-muted sm:text-xs">{s.label}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Airline landing hero (light, editorial): copy + CTAs over a framed aircraft photo with a hub tag,
 * an inset photo and a route graphic; the existing flight EnquiryForm sits in a sticky side card.
 * Reuses EnquiryForm unchanged (same fields, Zod validation, /api/enquiry, honest "email disabled"
 * message); the email records this page as the source page, so the agent sees the airline context.
 */
export default function AirlineHero({ airline }: { airline: AirlineDeal }) {
  const { phone, phoneIntl } = siteConfig.contact;
  const { hero, hub, name } = airline;

  return (
    <section aria-labelledby="airline-title" className="relative isolate overflow-hidden bg-gradient-to-b from-white via-white to-accent-soft/50">
      {/* Faint flight arcs in the background */}
      <svg aria-hidden viewBox="0 0 1200 500" fill="none" className="absolute right-0 top-0 -z-10 h-[32rem] w-full max-w-5xl opacity-70">
        <path d="M120 460 Q 520 40 1180 120" stroke="var(--color-accent-soft)" strokeWidth="2" strokeDasharray="2 12" strokeLinecap="round" />
        <path d="M320 500 Q 700 160 1200 300" stroke="var(--color-accent-soft)" strokeWidth="2" strokeDasharray="2 12" strokeLinecap="round" />
      </svg>

      <div className="container-site pb-12 pt-4 sm:pb-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-sm text-muted">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center hover:text-navy">
                Home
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

        <div className="mt-4 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_27rem] lg:gap-12">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-primary shadow-sm ring-1 ring-line">
              <Plane aria-hidden className="size-4 fill-primary" /> {hero.eyebrow} · {name}
            </p>
            <h1 id="airline-title" className="mt-5 text-balance font-display text-4xl leading-[1.04] text-navy sm:text-5xl lg:text-6xl">
              {hero.headline.before}
              <span className="text-primary">{hero.headline.highlight}</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg">{hero.intro}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <QuoteScrollButton targetId={AIRLINE_QUOTE_ID} />
              <a href={`tel:${phoneIntl}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy hover:text-primary">
                <span className="flex size-9 items-center justify-center rounded-full bg-accent-soft text-primary">
                  <Phone aria-hidden className="size-4" />
                </span>
                <span className="leading-tight">
                  <span className="block">Speak to an expert</span>
                  <span className="text-muted">{phone}</span>
                </span>
              </a>
            </div>

            {/* Photo composition */}
            <div className="relative mt-8 pb-6 sm:pb-8">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-accent-soft shadow-2xl shadow-navy/15 ring-1 ring-line">
                <Image
                  src={hero.image.src}
                  alt={hero.image.alt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1280px) 40rem, (min-width: 1024px) 55vw, 100vw"
                  className="object-cover object-[50%_45%]"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-navy shadow-md">
                  <span aria-hidden className="size-2 rounded-full bg-primary" /> Connects via <span className="hidden sm:inline">{hub.airport}</span>
                  <span className="sm:hidden">{hub.city}</span> ({hub.code})
                </span>
              </div>
              {hero.inset && (
                <div className="absolute -bottom-0 right-4 hidden aspect-[4/3] w-[34%] overflow-hidden rounded-2xl shadow-xl shadow-navy/20 ring-[5px] ring-white sm:block">
                  <Image src={hero.inset.src} alt={hero.inset.alt} fill sizes="14rem" className="object-cover" />
                </div>
              )}
              <div className="absolute bottom-0 left-4 max-w-[calc(100%-2rem)] sm:max-w-[58%]">
                <RouteGraphic hub={hub} />
              </div>
            </div>
          </div>

          {/* Quote card: the existing flight enquiry form */}
          <div id={AIRLINE_QUOTE_ID} className="min-w-0 scroll-mt-24 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-white p-5 shadow-2xl shadow-navy/10 ring-1 ring-line sm:p-6">
              <EnquiryForm
                tone="light"
                layout="compact"
                dense
                cabinHint="Cabins vary by airline and route. We confirm what's available."
                className="border-0 bg-transparent p-0 shadow-none sm:p-0"
                heading={
                  <div className="mb-4">
                    <h2 className="font-display text-2xl leading-tight text-navy">Get my flight quote</h2>
                    <p className="mt-1 text-sm leading-5 text-muted">
                      Tell us your route and dates. We&apos;ll check {name} and compare options for you.
                    </p>
                  </div>
                }
              />
            </div>
            <ul className="mt-4 grid gap-2 px-1 text-sm text-navy">
              <li className="flex items-center gap-2">
                <Headset aria-hidden className="size-4 text-primary" /> Real UK travel agents
              </li>
              <li className="flex items-center gap-2">
                <BadgeCheck aria-hidden className="size-4 text-primary" /> Free, no-obligation quote
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-xs leading-5 text-muted">
          123Flights is an independent UK travel agency. We are not affiliated with or endorsed by {name}; the airline&apos;s name and
          aircraft images are used only to identify it. Fares and availability are confirmed by our travel team when we quote.
        </p>
      </div>
    </section>
  );
}
