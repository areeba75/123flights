import FlightHeroImage from "@/components/flights/FlightHeroImage";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ChevronDown, Globe, Headset, Luggage, Plane, Route } from "lucide-react";
import AfricaQuoteButton from "@/components/africa/AfricaQuoteButton";
import CallLink from "@/components/africa/CallLink";
import RouteExplorer, { type ExplorerAirport } from "@/components/africa/RouteExplorer";
import { CountryFlag } from "@/components/destinations/CountryCard";
import CountryStickyCta from "@/components/destinations/CountryStickyCta";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import FaqSection from "@/components/faq/FaqSection";
import SectionHeading from "@/components/home/SectionHeading";
import { siteConfig } from "@/config/site";
import { AFRICA_FORM_ID, africaFaqs, africaGuide, africaLandingSlugs, africaWhyBook } from "@/data/africa-landing";
import { africaAirports, airportLabel, ukAirports } from "@/data/airports";
import { airlineGuideLogo, airlineGuidePath, airlineGuides } from "@/data/airline-guides";
import { countries, countryAirports, countryPath } from "@/data/countries";
import { destinationImage } from "@/lib/destinations";
import { breadcrumbLd, openGraphFor } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

/**
 * Paid-ads landing page (Google Ads / Meta Ads), 7 Dec 2026. Conversion = a delivered enquiry (the shared
 * EnquiryForm → /api/enquiry → Resend; analyticsId "africa"); secondary = click-to-call. Content is grounded in the
 * site's verified data only: no fares, schedules, durations or "direct" claims per route, no reviews or accreditation.
 * Hero photo: Table Mountain, Cape Town (public/images/destinations/cape-town.jpg, Unsplash licence, see docs).
 */
const PATH = "/flights-to-africa";
const TITLE = "Flights to Africa from the UK | Flight Quotes"; // + " | 123Flights" = 59 characters
const DESCRIPTION =
  "Explore flights from the UK to Nigeria, Ghana, Kenya, South Africa and more. Tell 123Flights your destination and travel dates to request a personalised flight quote.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: openGraphFor(PATH, {
    title: `${TITLE} | 123Flights`,
    description: DESCRIPTION,
    images: [{ url: "/images/destinations/cape-town.jpg", alt: "Table Mountain above Cape Town in golden light" }],
  }),
};

const AFRICAN_COUNTRIES = new Set(["Nigeria", "Ghana", "Kenya", "South Africa", "Ethiopia", "Uganda", "Tanzania", "Zimbabwe", "Egypt", "Morocco", "Rwanda", "Zambia"]);

export default function FlightsToAfricaPage() {
  const destinations = africaLandingSlugs.map((slug) => countries.find((c) => c.slug === slug)!).filter(Boolean);
  const toExplorer = (a: { code: string; city: string; country: string; name: string }): ExplorerAirport => ({
    code: a.code,
    city: a.city,
    country: a.country,
    label: airportLabel(a),
  });
  // Airlines whose guide lists verified routes to African countries (src/data/airline-guides, with sources).
  const airlines = airlineGuides
    .map((g) => ({ g, markets: [...new Set(g.routes.filter((r) => AFRICAN_COUNTRIES.has(r.country)).map((r) => r.country))] }))
    .filter((x) => x.markets.length > 0);

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Flights", path: "/flights" },
    { name: "Flights to Africa", path: PATH },
  ];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: africaFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const whyIcons = [Headset, Route, Luggage, BadgeCheck];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(crumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      {/* ---------- Hero: photo + headline + CTAs, enquiry form on the right (below on phones) ---------- */}
      <section data-country-hero aria-labelledby="africa-title" className="relative isolate overflow-hidden bg-navy text-white">
        <FlightHeroImage
          src="/images/destinations/cape-town.jpg"
          alt="Table Mountain above Cape Town in golden light"
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/80 via-navy-deep/50 via-42% to-transparent lg:bg-gradient-to-r lg:from-navy-deep/88 lg:via-navy-deep/62 lg:to-transparent" />
        {/* Copy on top, the enquiry form full width underneath in its horizontal ("wide") layout (client, 7 Dec 2026). */}
        <div className="container-site grid gap-5 pb-8 pt-4 sm:gap-4 sm:pt-8 xl:gap-8 lg:pb-14 xl:pt-12">
          <div>
            <nav aria-label="Breadcrumb" className="hidden sm:block">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/85">
                <li><Link href="/" className="hover:text-white hover:underline">Home</Link></li>
                <li aria-hidden>/</li>
                <li><Link href="/flights" className="hover:text-white hover:underline">Flights</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="font-semibold text-white">Flights to Africa</li>
              </ol>
            </nav>
            <h1 id="africa-title" className="mt-1 text-balance font-display text-3xl leading-[1.05] sm:mt-4 sm:text-5xl xl:mt-5 xl:text-6xl">
              Flights to Africa <span className="text-lime">from the UK</span>
            </h1>
            <p className="mt-2 text-sm leading-6 text-white/90 sm:hidden">Nigeria, Ghana, Kenya, South Africa and more, from UK airports.</p>
            <p className="mt-3 hidden max-w-2xl text-base leading-7 text-white/90 sm:block xl:mt-4 xl:max-w-xl xl:text-lg">
              From family visits to unforgettable holidays, let our travel team help you explore flight options to your chosen African
              destination.
            </p>
            <div className="mt-3 flex flex-wrap gap-3 xl:mt-5">
              <a
                href={`#${AFRICA_FORM_ID}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-primary-strong xl:min-h-12 xl:px-6 xl:text-base"
              >
                Get Your Free Flight Quote <ArrowRight aria-hidden className="size-4" />
              </a>
              <CallLink label="Speak to Our Travel Team" className="max-xl:hidden border-2 border-white/70 px-6 text-white hover:bg-white/10" />
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-white/90 sm:gap-x-5 sm:text-sm xl:mt-5">
              {["Free, no-obligation quote", "Direct and connecting options", `Call ${siteConfig.contact.phone}`].map((t, i) => (
                <li key={t} className={i === 2 ? "flex items-center gap-2 max-xl:hidden" : "flex items-center gap-1.5 sm:gap-2"}>
                  <BadgeCheck aria-hidden className="size-4 text-lime" /> {t}
                </li>
              ))}
              <li className="xl:hidden">
                <CallLink className="min-h-6 gap-1.5 text-xs text-white underline underline-offset-4 sm:text-sm" />
              </li>
            </ul>
          </div>

          {/* The form: scroll target for every "Get Flight Quote" button; the sticky bar hides while it is on screen. */}
          <div id={AFRICA_FORM_ID} data-hide-sticky-cta className="mx-auto w-full min-w-0 max-w-[63rem] scroll-mt-24">
            <div className="rounded-2xl bg-white/95 px-4 py-3.5 text-navy shadow-xl shadow-black/20 ring-1 ring-white/60 backdrop-blur sm:px-5">
              <EnquiryForm
                tone="light"
                layout="panel"
                dense
                analyticsId="africa"
                extras
                className="border-0 bg-transparent p-0 shadow-none sm:p-0"
                heading={
                  <div>
                    <h2 className="font-display text-xl tracking-tight text-navy">Get your free flight quote</h2>
                    <p className="mt-1 text-xs text-muted">Free, no obligation</p>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Popular destinations (image-first; swipe row on phones) ---------- */}
      <section aria-labelledby="dest-title" data-mood="savanna" className="bg-gradient-to-b from-mood-soft/80 to-white py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading
            id="dest-title"
            eyebrow="Popular destinations"
            title="Where in Africa are you flying?"
            intro="Choose a country to start your quote, or read our guide to it."
          />
          <ul
            aria-label="Popular African destinations"
            tabIndex={0}
            className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 outline-offset-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-5"
          >
            {destinations.map((c) => {
              const airports = countryAirports(c);
              const main = airports[0];
              // The li is "relative" so it contains the sr-only labels: otherwise they escape the scroll row and widen the page on phones.
              return (
                <li key={c.slug} className="relative flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-line bg-white sm:w-auto">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={c.image ?? "/images/destinations/worldwide.jpg"}
                      alt={c.imageAlt ?? ""}
                      fill
                      sizes="(min-width: 1280px) 13rem, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 78vw"
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-navy/70 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
                      <CountryFlag iso={c.iso} className="size-4 rounded-full ring-1 ring-white/70" />
                      {c.airports.join(" · ")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-display text-xl text-navy">{c.name}</h3>
                    <p className="text-sm font-semibold text-primary">{airports.map((a) => a.city).join(", ")}</p>
                    <p className="mt-1.5 flex-1 text-sm leading-6 text-muted">{c.tagline}</p>
                    <AfricaQuoteButton to={airportLabel(main)} srLabel={`flights to ${c.name}`} variant="solid" className="mt-4 w-full" />
                    <Link href={countryPath(c)} className="mt-2 inline-flex min-h-11 items-center justify-center text-sm font-semibold text-primary underline-offset-4 hover:underline">
                      {c.name} travel guide<span className="sr-only"> (flights, airports and tips)</span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Route explorer: UK airport → African destinations (no fares, no schedules) ---------- */}
      <section aria-labelledby="explorer-title" className="relative isolate overflow-hidden bg-mist py-10 sm:py-14">
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-76 bg-[#f8f4ee]">
          <div className="absolute inset-y-0 right-0 w-full md:w-[65%] md:max-w-5xl">
            <Image src="/images/africa-explorer-savanna.webp" alt="" fill sizes="(min-width: 768px) 65vw, 100vw" className="object-cover object-[right_48%]" />
            <div className="absolute inset-0 hidden bg-gradient-to-r from-[#f8f4ee] via-[#f8f4ee]/65 via-35% to-transparent to-78% md:block" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#fbf7f3]/95 to-[#fbf7f3]/65 md:hidden" />
          <div className="absolute inset-0 bg-gradient-to-t from-mist via-transparent via-42% to-transparent" />
        </div>
        <div className="container-site">
          <div className="mb-5 max-w-lg sm:mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-white/70 px-3 py-1 text-sm font-semibold text-primary-strong">
              <Globe aria-hidden className="size-4" /> Fly to Africa
            </span>
            <h2 id="explorer-title" className="relative mt-2 w-fit font-display text-4xl leading-tight tracking-tight text-navy sm:text-5xl">
              Explore <span className="italic text-primary-strong underline decoration-warm decoration-4 underline-offset-4">Africa</span>
              <span aria-hidden className="absolute -right-12 -top-2 hidden items-center text-primary-strong sm:flex">
                <span className="w-8 -rotate-12 border-t border-dashed border-current" />
                <Plane className="size-5 -rotate-12 fill-current" />
              </span>
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-navy sm:text-base">
              Choose an African destination to start your quote. Add a UK departure airport here or in the form.
            </p>
          </div>
          <RouteExplorer
            destinationFirst
            origins={ukAirports.map(toExplorer)}
            destinations={africaAirports.map((airport) => ({ ...toExplorer(airport), image: destinationImage(airport.code) }))}
          />
        </div>
      </section>

      {/* ---------- Why book with 123Flights (real service points only) ---------- */}
      <section aria-labelledby="why-title" className="bg-white py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading id="why-title" eyebrow="Why 123Flights" title="Why book with 123Flights?" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {africaWhyBook.map((w, i) => {
              const Icon = whyIcons[i] ?? Plane;
              return (
                <li key={w.title} className="rounded-3xl border border-line bg-white p-5">
                  <span aria-hidden className="flex size-11 items-center justify-center rounded-2xl bg-accent-soft text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg text-navy">{w.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{w.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Airlines (examples, verified markets only; no schedules) ---------- */}
      <section aria-labelledby="airlines-title" className="bg-mist py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading
            id="airlines-title"
            eyebrow="Airlines"
            title="Airlines flying to Africa"
            intro="Examples of airlines we can quote. Not every airline flies every route; we confirm the options for your dates."
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {airlines.map(({ g, markets }) => {
              const logo = airlineGuideLogo(g);
              return (
                <li key={g.slug}>
                  <Link
                    href={airlineGuidePath(g)}
                    className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-primary/40"
                  >
                    <span className="flex h-12 w-20 shrink-0 items-center justify-center rounded-xl bg-white px-2 ring-1 ring-line">
                      {logo ? (
                        <Image src={logo.src} alt="" width={logo.width} height={logo.height} sizes="5rem" className="h-auto max-h-8 w-auto max-w-full object-contain" />
                      ) : (
                        <span aria-hidden className="font-display text-lg text-primary-strong">{g.iata}</span>
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-navy group-hover:text-primary">{g.name}</span>
                      <span className="block text-sm text-muted">Africa routes in our guide: {markets.join(", ")}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Travel guide (compact accordion) ---------- */}
      <section aria-labelledby="guide-title" className="bg-white py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading id="guide-title" eyebrow="Travel guide" title="Planning your flight to Africa" />
          <div className="grid gap-3 lg:grid-cols-2">
            {africaGuide.map((g) => (
              <details key={g.title} name="africa-guide" className="group rounded-2xl border border-line bg-white open:border-primary/30 open:bg-accent-soft/40">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base">{g.title}</h3>
                  <ChevronDown aria-hidden className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="px-5 pb-5 text-sm leading-6 text-muted">
                  {g.text}
                  {g.title.startsWith("Travel documents") && (
                    <>
                      {" "}
                      <a href="https://www.gov.uk/foreign-travel-advice" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">
                        GOV.UK foreign travel advice<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQs (shared FAQ design) ---------- */}
      <FaqSection id="africa-faqs-title" eyebrow="FAQs" title="Flights to Africa: your questions" faqs={africaFaqs} group="africa-faqs" sectionId="faqs" />

      {/* ---------- Final conversion band (the sticky bar hides over it) ---------- */}
      <section data-hide-sticky-cta aria-labelledby="final-title" className="bg-white px-4 py-14 sm:py-20">
        <div className="container-site relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-12 text-white sm:px-12 sm:py-16">
          <Image src="/images/destinations/accra.jpg" alt="" fill sizes="(min-width: 1280px) 64rem, 100vw" className="-z-20 object-cover" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/75 via-65% to-navy-deep/40 sm:bg-gradient-to-r sm:from-navy-deep/92 sm:via-navy-deep/70 sm:to-transparent" />
          <h2 id="final-title" className="max-w-xl font-display text-3xl leading-tight sm:text-5xl">Ready to Fly to Africa?</h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-white/90">
            Tell us where and when you&apos;d like to travel. Our team can help you explore flight options for your journey.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`#${AFRICA_FORM_ID}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-bold text-white transition-colors hover:bg-primary-strong"
            >
              Get My Flight Quote <ArrowRight aria-hidden className="size-4" />
            </a>
            <CallLink label="Call Our Travel Team" className="border-2 border-white/70 px-6 text-white hover:bg-white/10" />
          </div>
        </div>
      </section>

      <CountryStickyCta countryName="Africa" quoteHref={`#${AFRICA_FORM_ID}`} analyticsId="africa" />
    </main>
  );
}
