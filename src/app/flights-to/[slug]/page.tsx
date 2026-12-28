import FlightPlanning from "@/components/flight-details/FlightPlanning";
import PageHeading from "@/components/layout/PageHeading";
import "@/components/flight-details/flight-detail.css";
import { FlightActions, FlightBanner } from "@/components/flight-details/FlightActions";
import DestinationSearch from "@/components/flight-details/DestinationSearch";
import ExplorePlaces from "@/components/flight-details/ExplorePlaces";
import FlightHeroImage from "@/components/flights/FlightHeroImage";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Bus,
  ChevronDown,
  Clock,
  Route,
  IdCard,
  Plane,
  Sun,
  Users,
  Wallet,
} from "lucide-react";
import CountryCard from "@/components/destinations/CountryCard";
import CountryPageMotion from "@/components/destinations/CountryPageMotion";
import DestinationAirports from "@/components/destinations/DestinationAirports";
import GuideTabs from "@/components/destinations/GuideTabs";
import CountryStickyCta from "@/components/destinations/CountryStickyCta";
import HashScrollFix from "@/components/destinations/HashScrollFix";
import FaqPanel from "@/components/faq/FaqPanel";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { FeaturedFareCard, type GuideRoute } from "@/components/flights-page/FeaturedFares";
import { explorePhotos } from "@/data/explore-photos";
import { exploreFor } from "@/data/country-explore";
import {
  countries,
  countryAirports,
  countryBySlug,
  countryPath,
  holidayPath,
  countryRegion,
  descriptionFor,
  faqsFor,
  guideFor,
  isIndexable,
} from "@/data/countries";

import { destinationHeroFocus, uaeFlightSummary } from "@/data/destination-flight-presentation";
import { holidayGuideFor } from "@/data/holiday-country-guides";
import { worldwideImage } from "@/data/home";
import { airportByCode } from "@/lib/search";
import { airlineGuideLogo, airlineGuidePath, airlineGuides } from "@/data/airline-guides";
import Image from "next/image";
import { countriesByRegion, destinationImage, fromFare, getCountryFares } from "@/lib/destinations";

import { breadcrumbLd, openGraphFor } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

/** Guide sections (src/data/country-guides.ts) are always written in this order; the tabs use short labels. */
const guideTabs = [
  { label: "Flights from the UK", icon: Plane },
  { label: "Best time to go", icon: Sun },
  { label: "Family & things to do", icon: Users },
  { label: "Entry advice", icon: IdCard },
  { label: "Getting around", icon: Bus },
  { label: "Money & essentials", icon: Wallet },
];

export async function generateMetadata({ params }: PageProps<"/flights-to/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = countryBySlug(slug);
  if (!c) return { title: "Destination not found", robots: { index: false, follow: true } };
  return {
    title: `Flights to ${c.name} from the UK`,
    // Unique, hand-written per country (src/data/country-guides.ts); no prices, so it never goes stale.
    description:
      descriptionFor(c) ?? `Flights from the UK to ${c.name}: airports, travel tips and a free quote from our UK team.`,
    alternates: { canonical: countryPath(c) },
    // Indexed only when the country is marked ready and has a written guide (src/data/countries.ts).
    // Spread, not `robots: undefined`: an undefined key would wipe the layout's index/googleBot directives.
    ...(isIndexable(c) ? {} : { robots: { index: false, follow: true } }),
    openGraph: openGraphFor(countryPath(c), c.image ? { images: [{ url: c.image, alt: c.imageAlt ?? "" }] } : {}),
  };
}

export default async function CountryPage({ params }: PageProps<"/flights-to/[slug]">) {
  const { slug } = await params;
  const c = countryBySlug(slug);
  if (!c) notFound();

  const fares = await getCountryFares(c);
  const airports = countryAirports(c);
  const region = countryRegion(c);
  const guide = guideFor(c);
  const faqs = faqsFor(c);
  // "Why visit the United States?", "Why visit Kenya?"
  const placeName = /^United /.test(c.name) ? `the ${c.name}` : c.name;
  const mainCode = c.airports[0];
  const quoteHref = "#flight-quote";
  const travelGuide = exploreFor(slug);
  const places = travelGuide?.places ?? [];
  const offers = fares.filter((offer, index) =>
    fares.findIndex(other => other.from === offer.from && other.to === offer.to && other.airline === offer.airline) === index
  ).slice(0, 4);

  // Related countries: only show alternatives in the same region.
  const groups = countriesByRegion();
  const sameRegion = groups.find((g) => g.region === region)?.items.filter((x) => x.slug !== c.slug) ?? [];
  const relatedTitle = region === "Africa" ? "More flights to Africa" : `More destinations in ${region === "Middle East" || region === "Americas" ? "the " : ""}${region}`;
  const related = sameRegion.slice(0, 4);
  const relatedPrices = new Map(
    await Promise.all(related.map(async (r) => [r.slug, fromFare(await getCountryFares(r))?.priceGBP] as const)),
  );

  // Flight journey (8 Dec 2026): Home › Flights › Flights to <country>. The holiday page has its own breadcrumb.
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Flights", path: "/flights" },
    { name: `Flights to ${c.name}`, path: countryPath(c) },
  ];
  // Airlines whose guide lists VERIFIED routes to this country (src/data/airline-guides, with sources). No schedules.
  const airlines = airlineGuides
    .map((g) => ({ g, routes: g.routes.filter((r) => c.airports.includes(r.to) || r.country === c.name) }))
    .filter((x) => x.routes.length > 0);
  // Use only routes serving an airport selectable in this country's enquiry form.
  const guideRoutes: GuideRoute[] = airlines.flatMap(({ g, routes }) => routes
    .filter(route => c.airports.includes(route.to))
    .map(route => ({
      from: route.from, to: route.to, airline: g.name, via: route.via,
      badge: route.kind === "direct" ? "Direct" : route.kind === "connecting" ? "Connecting" : "Routing on request",
    })));
  const cards: (GuideRoute | typeof offers[number])[] = [...offers];
  if (cards.length < 2) {
    for (const route of guideRoutes) {
      if (cards.some(card => card.from === route.from && card.to === route.to && card.airline === route.airline)) continue;
      cards.push(route);
      if (cards.length === 4) break;
    }
  }
  // Enquiry starting points only. Do not imply an airline, a published fare or a nonstop service.
  for (const from of ["LHR", "MAN"]) {
    if (cards.length >= 2) break;
    if (!cards.some(card => card.from === from)) cards.push({ from, to: mainCode, badge: "Route enquiry" });
  }
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };


  
  const mainAirport = airports[0];
  const mainCity = mainAirport?.city ?? c.name;
  const ghanaHero = c.slug === "ghana" ? {
    src: "/images/destinations/explore/ghana-independence-arch.webp",
    alt: "Independence Arch at Black Star Square in Accra",
    caption: "Independence Arch, Accra",
    credit: {
      author: "George Appiah",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://commons.wikimedia.org/wiki/File:Independence_Arch_-_Accra,_Ghana1.jpg",
      title: "Independence Arch - Accra, Ghana1.jpg",
    },
  } : undefined;
  const verifiedRoutes = airlines.flatMap(({ routes: options }) => options).filter((route) => route.to === mainCode);
  const hasDirect = verifiedRoutes.some((route) => route.kind === "direct");
  const hasConnection = verifiedRoutes.some((route) => route.kind === "connecting");
  const routeSummary = hasDirect && hasConnection ? "Direct and connecting options"
    : hasDirect ? "Ask about direct flights"
    : hasConnection ? "Ask about connecting flights" : "Check routes for your dates";
  const isUae = slug === "united-arab-emirates";
  const displayName = isUae ? "the UAE" : placeName;
  const headingClass = "font-display text-3xl leading-tight tracking-tight text-navy sm:text-4xl";
  const heroImage = ghanaHero?.src ?? c.image ?? worldwideImage;
  const tabs = guide.map((s, i) => ({ label: guideTabs[i]?.label ?? s.heading, heading: s.heading, paragraphs: s.paragraphs, points: s.points }));
  const tabIcons = guide.map((_, i) => {
    const Icon = guideTabs[i]?.icon ?? Plane;
    return <Icon key={i} className="size-4" />;
  });

  return (
    <CountryPageMotion className="flight-detail pb-12 [&>section+section]:mt-10 sm:[&>section+section]:mt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(crumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      <section data-country-hero aria-labelledby="country-hero-title" className="border-b border-line">
        <div className="relative isolate overflow-hidden bg-navy-deep text-white">
          <div className="absolute inset-0 -z-20" style={{ objectPosition: destinationHeroFocus[slug] ?? "center" }}>
            <FlightHeroImage src={heroImage} alt={ghanaHero?.alt ?? c.imageAlt ?? ""} sizes="100vw" className="object-cover [object-position:inherit]" />
          </div>
          <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-navy-deep/90 via-navy-deep/55 to-navy-deep/15" />
          <div className="container-site pb-7 pt-14 sm:pb-10 sm:pt-20">
            <div className="mb-9 max-w-2xl sm:mb-14">
              <PageHeading id="country-hero-title" className="max-w-[17ch] text-balance font-display">Flights to {displayName} <span className="block">from the UK</span></PageHeading>
              <p className="mb-6 mt-4 max-w-xl text-base leading-relaxed sm:text-lg">{isUae ? uaeFlightSummary.intro : c.intro}</p>
              <FlightActions href={quoteHref} />
            </div>
            <DestinationSearch airports={airports} />
          </div>
        </div>
        <ul aria-label="Flight overview" className="container-site grid gap-3 py-5 text-sm font-semibold text-navy sm:grid-cols-3 sm:divide-x sm:divide-line">
          <li className="flex items-center gap-2 sm:justify-center"><Plane aria-hidden className="size-4 shrink-0 text-primary" />UK departures</li>
          <li className="flex items-center gap-2 sm:justify-center">{isUae ? <Clock aria-hidden className="size-4 shrink-0 text-primary" /> : <Plane aria-hidden className="size-4 shrink-0 text-primary" />}{isUae ? uaeFlightSummary.timing : `Arrive in ${mainCity} (${mainCode})`}</li>
          <li className="flex items-center gap-2 sm:justify-center"><Route aria-hidden className="size-4 shrink-0 text-primary" />{routeSummary}</li>
        </ul>
      </section>

      <section id="fares" aria-labelledby="fares-title" className="container-site scroll-mt-24">
        <div>
          <SectionHeading
            id="fares-title"
            eyebrow={offers.length ? "Latest flight deals" : "Plan your flight"}
            title={`Featured flights to ${airports.length === 1 ? mainCity : displayName}`}
            intro="Choose a route to fill in your flight details above. Your dates and contact details stay in place."
            action={<SectionCta href="/flights#all-fares" variant="outline">View all flights</SectionCta>}
          />
            <ul aria-label={`Flights to ${c.name}`} className={`grid gap-5 sm:grid-cols-2 ${cards.length === 3 ? "lg:grid-cols-3" : cards.length === 4 ? "xl:grid-cols-4" : ""}`}>
              {cards.map((offer, index) => {
                const city = airportByCode(offer.to)?.city ?? offer.to;
                const previous = cards.slice(0, index).filter(card => card.to === offer.to).length;
                const images = [
                  destinationImage(offer.to),
                  ...places.filter(place => place.area === city).map(place => place.photo.src),
                  ...(travelGuide?.whyVisit.items.filter(item => item.kind !== "food" && item.photo.alt.includes(city)).map(item => item.photo.src) ?? []),
                  ...(offer.to === "ACC" ? [explorePhotos["ghana/w-jamestown"].src] : []),
                ];
                const choices = [...new Set(images)];
                const image = choices[previous] ?? ["/images/airline-deals/hero-gate.jpg", "/images/flights/window-sunset.jpg", "/images/flights/family-gate.jpg"][previous - choices.length];
                return (
                  <li key={`${offer.from}-${offer.to}-${offer.airline}`} className="min-w-0">
                    <FeaturedFareCard fare={offer} d={{ city, country: c.name, image }} inline />
                  </li>
                );
              })}
            </ul>
        </div>
      </section>

      <ExplorePlaces slug={slug} displayName={displayName} />

      <FlightPlanning slug={slug} place={displayName} href={quoteHref} />
      <section id="guide" aria-labelledby="guide-title" className="container-site scroll-mt-24">
        <h2 data-country-reveal id="guide-title" className={headingClass + " mb-5 sm:mb-6"}>Plan your flight</h2>
        <div id="country-faqs" className="scroll-mt-20">
          <FaqPanel id="country-faqs-title" title={`Flight questions about ${c.name}`} faqs={faqs} group={`${c.slug}-faqs`} />
        </div>
        {tabs.length > 0 && (
          <details className="group mt-5 rounded-xl border border-line">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-4 text-sm font-bold text-navy [&::-webkit-details-marker]:hidden">
              More travel advice <ChevronDown aria-hidden className="size-4 text-primary motion-safe:transition-transform group-open:rotate-180" />
            </summary>
            <div className="p-4 pt-0"><GuideTabs tabs={tabs} icons={tabIcons} /></div>
          </details>
        )}
        {airlines.length > 0 && (
          <details id="airlines" className="group mt-4 scroll-mt-24 rounded-xl border border-line">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-4 text-sm font-bold text-navy [&::-webkit-details-marker]:hidden">
                Airline guides for {displayName} <ChevronDown aria-hidden className="size-4 text-primary motion-safe:transition-transform group-open:rotate-180" />
              </summary>
              <ul className="grid gap-3 px-4 pb-4 sm:grid-cols-2 lg:grid-cols-3">
                {airlines.map(({ g, routes: rs }) => {
                  const logo = airlineGuideLogo(g);
                  return (
                    <li key={g.slug}>
                      <Link href={airlineGuidePath(g)} className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-primary/40">
                        <span className="flex h-12 w-20 shrink-0 items-center justify-center rounded-xl bg-white px-2 ring-1 ring-line">
                          {logo ? (
                            <Image src={logo.src} alt="" width={logo.width} height={logo.height} sizes="5rem" className="h-auto max-h-8 w-auto max-w-full object-contain" />
                          ) : (
                            <span aria-hidden className="font-display text-lg text-primary-strong">{g.iata}</span>
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-semibold text-navy group-hover:text-primary">{g.name}</span>
                          <span className="mt-0.5 block text-sm text-muted">
                            {rs.map((r) => `${r.from} → ${r.to} ${r.kind === "direct" ? "(nonstop)" : r.kind === "connecting" ? `(via ${r.via})` : "(ask us)"}`).join(" · ")}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
          </details>
        )}

      </section>

      <DestinationAirports countryName={displayName} airports={airports} fares={fares} />

      {/* ---------- Related destinations ---------- */}
      {related.length > 0 && <section aria-labelledby="related-title" className="bg-white">
        <div className="container-site">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
            <h2 data-country-reveal id="related-title" className={headingClass}>{relatedTitle}</h2>
            <SectionCta href="/holidays#destinations" variant="outline">All destinations</SectionCta>
          </div>
          <ul aria-label={relatedTitle} tabIndex={0} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 outline-offset-4 sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {related.map((r) => (
              <li key={r.slug} className="w-[78%] shrink-0 snap-start sm:w-auto">
                <CountryCard country={r} fromPrice={relatedPrices.get(r.slug)} />
              </li>
            ))}
          </ul>
          {[...relatedPrices.values()].some((p) => p != null) && (
            <p className="mt-4 text-xs text-muted">*Starting-from economy fares per person. We confirm the price for your dates.</p>
          )}
        </div>
      </section>}

      {/* ---------- The separate holiday journey for this country ---------- */}
      {holidayGuideFor(slug) && <section aria-labelledby="holiday-link-title" className="bg-white">
        <div className="container-site">
          <Link
            href={holidayPath(c)}
            className="group flex flex-col gap-2 rounded-xl border border-line bg-accent-soft/50 px-5 py-5 transition-colors sm:px-6 hover:border-primary/40 sm:flex-row sm:items-center sm:justify-between"
          >
            <span>
              <span data-country-reveal id="holiday-link-title" className="block font-display text-xl text-navy">Planning a holiday in {placeName}?</span>
              <span className="block text-sm text-muted">Places to see, holiday ideas and where to stay.</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold text-primary">
              {c.name} holidays <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>}

      <FlightBanner place={placeName} image={heroImage} href={quoteHref} />

      {/* Phones/tablets: quote always one tap away (hidden over the hero, the closing band and the footer). */}
      <CountryStickyCta countryName={c.name} quoteHref={quoteHref} />
      <HashScrollFix />
    </CountryPageMotion>
  );
}
