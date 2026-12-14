import FlightHeroImage from "@/components/flights/FlightHeroImage";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Bus,
  ChevronDown,
  Clock,
  MapPin,
  Route,
  IdCard,
  Plane,
  Sun,
  Users,
  Wallet,
} from "lucide-react";
import CountryCard from "@/components/destinations/CountryCard";
import DestinationAirports from "@/components/destinations/DestinationAirports";
import PhotoCredits from "@/components/destinations/PhotoCredits";
import GuideTabs from "@/components/destinations/GuideTabs";
import CountryStickyCta from "@/components/destinations/CountryStickyCta";
import HashScrollFix from "@/components/destinations/HashScrollFix";
import FaqPanel from "@/components/faq/FaqPanel";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { routes, siteConfig } from "@/config/site";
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
  type Country,
} from "@/data/countries";
import { exploreFor } from "@/data/country-explore";
import { worldwideImage } from "@/data/home";
import { airportByCode } from "@/lib/search";
import { airlineGuideLogo, airlineGuidePath, airlineGuides } from "@/data/airline-guides";
import Image from "next/image";
import { countriesByRegion, fromFare, getCountryFares } from "@/lib/destinations";
import { toFareCard } from "@/lib/fare-card";
import { offerPath } from "@/lib/offer-slug";
import { breadcrumbLd, openGraphFor } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

const listCities = (c: Country) => {
  const cities = countryAirports(c).map((a) => a.city);
  return cities.length > 1 ? `${cities.slice(0, -1).join(", ")} and ${cities.at(-1)}` : (cities[0] ?? c.name);
};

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
  const explore = exploreFor(c.slug);
  // "Why visit the United States?", "Why visit Kenya?"
  const placeName = /^United /.test(c.name) ? `the ${c.name}` : c.name;
  const mainCode = c.airports[0];
  const quoteHref = `${routes.quote}?to=${mainCode}`;

  // Related countries: same region first, then the rest (internal links for users and crawlers).
  const groups = countriesByRegion();
  const sameRegion = groups.find((g) => g.region === region)?.items.filter((x) => x.slug !== c.slug) ?? [];
  const related = [...sameRegion, ...countries.filter((x) => x.slug !== c.slug && !sameRegion.includes(x))].slice(0, 4);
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
    .map((g) => ({ g, routes: g.routes.filter((r) => r.country === c.name) }))
    .filter((x) => x.routes.length > 0);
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
  const places = explore?.places ?? [];
  const featuredPlaces = c.slug === "ghana" ? [places[0], places[2], places[1]] : places.slice(0, 3);
  const credits = featuredPlaces.map(({ name, photo }) => ({ name, credit: photo.credit }));
  if (ghanaHero) credits.unshift({ name: ghanaHero.caption, credit: ghanaHero.credit });
  const arrivalText = guide[4]?.paragraphs[0];
  const headingClass = "mb-4 font-display text-3xl leading-tight tracking-tight text-navy after:mt-2 after:block after:h-1 after:w-10 after:rounded-full after:bg-green sm:text-4xl";
  const quoteClass = "inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2 text-sm font-bold text-white hover:bg-primary-strong";
  const tabs = guide.map((s, i) => ({ label: guideTabs[i]?.label ?? s.heading, heading: s.heading, paragraphs: s.paragraphs, points: s.points }));
  const tabIcons = guide.map((_, i) => {
    const Icon = guideTabs[i]?.icon ?? Plane;
    return <Icon key={i} className="size-4" />;
  });

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(crumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      <section data-country-hero aria-labelledby="country-hero-title" className="container-site py-4 sm:py-6">
        <div className="grid overflow-hidden rounded-2xl bg-mist md:grid-cols-[0.85fr_1.15fr]">
          <div className="flex min-w-0 flex-col items-start justify-center px-5 py-7 sm:p-8 lg:py-10 lg:pl-10">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-widest text-navy after:mt-2 after:block after:h-1 after:w-10 after:rounded-full after:bg-green">UK to {mainCity}</p>
            <h1 id="country-hero-title" className="text-balance font-display text-4xl leading-[1.02] tracking-tight text-navy sm:text-5xl xl:text-6xl">Flights to {c.name} from the UK</h1>
            <p className="mb-4 mt-3 max-w-sm text-sm leading-relaxed text-muted sm:text-base">{c.intro}</p>
            <Link href={quoteHref} className={quoteClass}>Get a flight quote <ArrowRight aria-hidden className="size-4" /></Link>
          </div>
          <figure className="relative aspect-[16/9] min-w-0 md:aspect-auto md:min-h-72 md:[clip-path:polygon(9%_0,100%_0,100%_100%,0_100%)]">
            <FlightHeroImage src={ghanaHero?.src ?? c.image ?? worldwideImage} alt={ghanaHero?.alt ?? c.imageAlt ?? ""} sizes="(min-width: 1280px) 34rem, (min-width: 768px) 54vw, calc(100vw - 2rem)" className={ghanaHero ? "object-cover object-top" : "object-cover"} />
            {ghanaHero && <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-end gap-1.5 bg-gradient-to-t from-navy-deep/95 to-transparent px-4 pb-3 pt-7 text-xs font-semibold text-white"><MapPin aria-hidden className="size-4" />{ghanaHero.caption}</figcaption>}
          </figure>
        </div>
        <ul aria-label="Flight overview" className="mt-4 grid gap-x-3 gap-y-2 rounded-xl bg-mist px-4 py-3 text-sm font-semibold text-navy sm:grid-cols-3 sm:divide-x sm:divide-line">
          <li className="flex items-center gap-2 sm:justify-center"><Plane aria-hidden className="size-5 shrink-0 text-primary" />UK to {mainCity}</li>
          <li className="flex items-center gap-2 sm:justify-center"><Clock aria-hidden className="size-5 shrink-0 text-primary" />{explore?.snapshot.flight ?? "Flight times vary by route"}</li>
          <li className="flex items-center gap-2 sm:justify-center"><Route aria-hidden className="size-5 shrink-0 text-primary" />{airlines.some(({ routes: rs }) => rs.some((r) => r.kind === "direct")) ? "Direct and connecting options" : "Ask about connections"}</li>
        </ul>
      </section>

      <section id="fares" aria-labelledby="fares-title" className="container-site scroll-mt-20 pb-7 sm:pb-9">
        <div>
          <h2 id="fares-title" className={headingClass}>Popular routes to {airports.length === 1 ? mainCity : c.name}</h2>
          {fares.length > 0 ? (
            <ul aria-label={`Flights to ${c.name}`} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {fares.slice(0, 6).map((offer) => {
                const fare = toFareCard(offer);
                const origin = airportByCode(offer.from);
                const departure = origin && origin.name !== origin.city ? `${origin.city} ${origin.name}` : fare.fromCity;
                const route = airlines.find(({ g }) => g.name === offer.airline)?.routes.find((r) => r.from === offer.from && r.to === offer.to);
                const connection = route?.kind === "connecting" && airportByCode(route.via)?.city;
                const detail = route?.kind === "direct" ? "Direct" : connection ? `Via ${connection}` : fare.airline;
                return (
                  <li key={fare.id} className="min-w-0">
                    <Link href={fare.price ? offerPath(offer) : fare.quoteHref} className="group flex h-full min-h-16 items-center gap-2.5 rounded-xl border border-line bg-white p-3 hover:border-primary sm:px-4">
                      <Plane aria-hidden className="size-5 shrink-0 text-primary" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold leading-tight text-navy">{departure}{airports.length > 1 && ` to ${fare.toCity}`}</span>
                        <span className="mt-0.5 block text-sm text-muted">{detail}{fare.price && ` ? From ${fare.price} per person`}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-primary group-hover:underline sm:text-sm">
                        {fare.price ? "View fare" : "Check fares"} <ArrowRight aria-hidden className="size-4" />
                        <span className="sr-only"> for {fare.airline}, {departure} to {fare.toCity}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="rounded-3xl border border-dashed border-line bg-mist p-6 sm:p-8">
              <p className="font-display text-xl text-navy">No recent fares listed for {c.name} yet</p>
              <p className="mt-2 max-w-xl text-muted">
                We still quote flights to {listCities(c)} and anywhere else in {c.name}. Tell us your dates and a UK
                agent will send you fares.
              </p>
              <Link href={quoteHref} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-strong">
                Get a flight quote <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {featuredPlaces.length > 0 && (
        <section id="explore" aria-labelledby="explore-title" className="container-site scroll-mt-20 pb-8 sm:pb-10">
          <h2 id="explore-title" className={headingClass}>Explore {c.name}</h2>
          <ul className="grid gap-3 sm:grid-cols-[1.1fr_1fr] sm:grid-rows-2">
            {featuredPlaces.map(({ name, blurb, photo }, index) => (
              <li key={name} className={`relative isolate flex min-h-48 items-end overflow-hidden rounded-xl bg-navy-deep sm:min-h-44 ${index === 0 ? "sm:row-span-2" : ""}`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1280px) 35rem, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/35 to-transparent" />
                <div className="relative w-full px-4 pb-4 pt-16 text-white sm:px-5">
                  <h3 className="font-display text-2xl leading-tight">{name}</h3>
                  <p className="mt-0.5 text-sm leading-snug">{blurb}</p>
                </div>
              </li>
            ))}
          </ul>
          <PhotoCredits items={credits} />
        </section>
      )}

      <section id="guide" aria-labelledby="guide-title" className="container-site scroll-mt-20 pb-8 sm:pb-10">
        <h2 id="guide-title" className={headingClass}>Plan your flight</h2>
        <div className="grid items-start gap-4 md:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl bg-mist p-5">
            <MapPin aria-hidden className="size-6 shrink-0 text-primary" />
            <div>
              <h3 className="font-display text-xl text-navy">Arriving in {mainCity}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{arrivalText ?? `We?ll help you choose an arrival airport in ${placeName}.`}</p>
              <a href="#airports" className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary hover:underline">View airports <ArrowRight aria-hidden className="size-4" /></a>
            </div>
          </div>
          <div id="country-faqs" className="scroll-mt-20">
            <FaqPanel compact id="country-faqs-title" title={`Flight questions about ${c.name}`} faqs={faqs} group={`${c.slug}-faqs`} />
          </div>
        </div>
        {tabs.length > 0 && (
          <details className="group mt-4 rounded-xl border border-line">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-4 text-sm font-bold text-navy [&::-webkit-details-marker]:hidden">
              More travel advice <ChevronDown aria-hidden className="size-4 text-primary group-open:rotate-180" />
            </summary>
            <div className="p-4 pt-0"><GuideTabs tabs={tabs} icons={tabIcons} /></div>
          </details>
        )}
      </section>

      {/* ---------- Airlines with verified routes to this country (links to the airline journey) ---------- */}
      {airlines.length > 0 && (
        <section id="airlines" aria-labelledby="airlines-title" className="scroll-mt-20 bg-mist py-7 sm:py-9">
          <div className="container-site">
            <SectionHeading
              id="airlines-title"
              eyebrow="Airlines"
              title={`Airlines flying to ${c.name}`}
              intro="Routes listed in our airline guides, checked against each airline's own information. We confirm the options for your dates."
            />
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
          </div>
        </section>
      )}

      <DestinationAirports countryName={c.name} airports={airports} fares={fares} />

      {/* ---------- Related destinations ---------- */}
      <section aria-labelledby="related-title" className="bg-white pb-7 sm:pb-9">
        <div className="container-site">
          <SectionHeading
            id="related-title"
            eyebrow="More destinations"
            title={region === "Africa" ? "More flights to Africa" : "More destinations worldwide"}
            action={<SectionCta href="/holidays#destinations" variant="outline">All destinations</SectionCta>}
          />
          <ul aria-label={region === "Africa" ? "More flights to Africa" : "More destinations worldwide"} tabIndex={0} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 outline-offset-4 sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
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
      </section>

      {/* ---------- Closing CTA (country photo) ---------- */}
      {/* ---------- The separate holiday journey for this country ---------- */}
      <section aria-labelledby="holiday-link-title" className="bg-white pb-10">
        <div className="container-site">
          <Link
            href={holidayPath(c)}
            className="group flex flex-col gap-2 rounded-3xl border border-line bg-accent-soft/50 p-6 transition-colors hover:border-primary/40 sm:flex-row sm:items-center sm:justify-between"
          >
            <span>
              <span id="holiday-link-title" className="block font-display text-xl text-navy">Planning a holiday in {placeName}?</span>
              <span className="block text-sm text-muted">Places to see, holiday ideas and where to stay.</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold text-primary">
              {c.name} holidays <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>

      <section data-hide-sticky-cta aria-labelledby="country-cta-title" className="container-site pb-8 sm:pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-navy-deep p-5 text-white sm:px-8">
          <div>
            <h2 id="country-cta-title" className="font-display text-3xl tracking-tight">Ready to fly to {placeName}?</h2>
            <p className="mt-1 text-sm text-white/90">Share your dates for a free flight quote, or <a href={`tel:${siteConfig.contact.phoneIntl}`} className="underline underline-offset-2">call our travel team</a>.</p>
          </div>
          <Link href={quoteHref} className={quoteClass}>Get a flight quote <ArrowRight aria-hidden className="size-4" /></Link>
        </div>
      </section>

      {/* Phones/tablets: quote always one tap away (hidden over the hero, the closing band and the footer). */}
      <CountryStickyCta countryName={c.name} quoteHref={quoteHref} />
      <HashScrollFix />
    </main>
  );
}
