import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Banknote,
  Bus,
  CalendarDays,
  Clock,
  IdCard,
  Landmark,
  Languages,
  Plane,
  Sun,
  Users,
  Wallet,
} from "lucide-react";
import CountryCard from "@/components/destinations/CountryCard";
import CountryCta from "@/components/destinations/CountryCta";
import CountryHero from "@/components/destinations/CountryHero";
import GuideTabs from "@/components/destinations/GuideTabs";
import CountryStickyCta from "@/components/destinations/CountryStickyCta";
import HashScrollFix from "@/components/destinations/HashScrollFix";
import FaqSection from "@/components/faq/FaqSection";
import FareCard from "@/components/flights/FareCard";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { routes } from "@/config/site";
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
import { airlineGuideLogo, airlineGuidePath, airlineGuides } from "@/data/airline-guides";
import Image from "next/image";
import { countriesByRegion, fromFare, getCountryFares } from "@/lib/destinations";
import { toFareCard } from "@/lib/fare-card";
import { offerPath } from "@/lib/offer-slug";
import { formatGBP } from "@/lib/format";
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

/**
 * Country page (redesigned 4 Dec 2026: image-led, airy, editorial). Order:
 * hero → snapshot strip → Why visit (photo cards) → Top places (mosaic) → fares (boarding-pass cards) →
 * Best for → airports → travel guide (tabs) → FAQs → related countries → closing photo CTA.
 */
export default async function CountryPage({ params }: PageProps<"/flights-to/[slug]">) {
  const { slug } = await params;
  const c = countryBySlug(slug);
  if (!c) notFound();

  const fares = await getCountryFares(c);
  const from = fromFare(fares);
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


  
  const snapshot = [
    ...(explore
      ? [
          { icon: Plane, label: "Flight time", value: explore.snapshot.flight },
          { icon: CalendarDays, label: "Best time to go", value: explore.snapshot.bestTime },
          { icon: Clock, label: "Time zone", value: explore.snapshot.timeZone },
        ]
      : []),
    { icon: Landmark, label: "Capital", value: c.facts.capital },
    { icon: Banknote, label: "Currency", value: c.facts.currency },
    { icon: Languages, label: "Language", value: c.facts.language },
  ];
  const onThisPage = [
    { href: "#fares", label: "Fares" },
    ...(airlines.length ? [{ href: "#airlines", label: "Airlines" }] : []),
    { href: "#airports", label: "Airports" },
    { href: "#guide", label: "Travel guide" },
    { href: "#country-faqs", label: "FAQs" },
  ];
  const tabs = guide.map((s, i) => ({ label: guideTabs[i]?.label ?? s.heading, heading: s.heading, paragraphs: s.paragraphs, points: s.points }));
  const tabIcons = guide.map((_, i) => {
    const Icon = guideTabs[i]?.icon ?? Plane;
    return <Icon key={i} className="size-4" />;
  });

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(crumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      {/* ---------- Hero ---------- */}
      <CountryHero
        country={c}
        isAfrica={region === "Africa"}
        airports={airports}
        fromPrice={from?.priceGBP}
        quoteHref={quoteHref}
      />

      {/* ---------- Snapshot strip (overlaps the hero) + in-page links ---------- */}
      <div className="container-site relative z-10 -mt-14 sm:-mt-16">
        <div className="rounded-[1.75rem] bg-white p-5 shadow-2xl shadow-navy/10 ring-1 ring-line/70 sm:p-7">
          <h2 className="sr-only">{c.name} at a glance</h2>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-0 lg:divide-x lg:divide-line">
            {snapshot.map(({ icon: Icon, label, value }) => (
              <div key={label} className="min-w-0 lg:px-5 lg:first:pl-0 lg:last:pr-0">
                <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-muted">
                  <Icon aria-hidden className="size-3.5 text-primary" />
                  {label}
                </dt>
                <dd className="mt-1.5 text-sm font-semibold leading-snug text-navy">{value}</dd>
              </div>
            ))}
          </dl>
          <nav aria-label="On this page" className="mt-6 border-t border-line pt-5">
            <ul className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {onThisPage.map((l) => (
                <li key={l.href} className="shrink-0">
                  <a href={l.href} className="inline-flex min-h-10 items-center rounded-full bg-mist px-4 text-sm font-semibold text-navy transition-colors hover:bg-accent-soft">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* ---------- Fares (boarding-pass cards) ---------- */}
      <section id="fares" aria-labelledby="fares-title" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <div className="container-site">
          <SectionHeading
            id="fares-title"
            eyebrow="Fares"
            title={`Flights to ${c.name}`}
            intro={
              from
                ? "Starting-from fares per person. Prices change daily, so we confirm yours in a free quote."
                : `Popular routes to ${c.name}. Tell us your dates and we'll check fares for you in a free quote.`
            }
            action={<SectionCta href={quoteHref} variant="outline">Quote my dates</SectionCta>}
          />
          {/* Phones: a swipeable row (next card peeks in) instead of a tall stack; tablet/desktop: grid of up to six. */}
          {fares.length > 0 ? (
            <ul aria-label={`Flights to ${c.name}`} tabIndex={0} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 outline-offset-4 sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {fares.slice(0, 6).map((o) => (
                <FareCard key={o.id} as="li" fare={toFareCard(o)} className="w-[85%] shrink-0 snap-start only:w-full sm:w-auto" />
              ))}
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

      {/* ---------- Airlines with verified routes to this country (links to the airline journey) ---------- */}
      {airlines.length > 0 && (
        <section id="airlines" aria-labelledby="airlines-title" className="scroll-mt-20 bg-mist py-16 sm:py-24">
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

      {/* ---------- Airports ---------- */}
      <section id="airports" aria-labelledby="airports-title" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <div className="container-site">
          <SectionHeading
            id="airports-title"
            eyebrow="Airports"
            title={`Where you can fly in ${c.name}`}
            intro={`The airports we quote most often. Flying somewhere else in ${c.name}? We'll find the best connection.`}
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {airports.map((a) => {
              const best = fromFare(fares.filter((o) => o.to === a.code));
              return (
                <li key={a.code}>
                  <Link
                    href={best ? offerPath(best) : `${routes.quote}?to=${a.code}`}
                    className="group flex h-full flex-col rounded-3xl border border-line bg-white p-5 transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-xl hover:shadow-navy/5 sm:p-6"
                  >
                    <span className="flex items-center gap-3 font-display text-3xl leading-none text-navy sm:text-4xl">
                      <span className="text-muted">UK</span>
                      <Plane aria-hidden className="size-5 text-primary transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                      <span className="text-primary">{a.code}</span>
                    </span>
                    <span className="mt-3 block font-display text-xl text-navy sm:mt-5">{a.city}</span>
                    <span className="mt-0.5 block text-sm text-muted">{a.name === a.city ? `${a.city} airport` : `${a.name} Airport`}</span>
                    <span className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3 text-sm sm:mt-6 sm:pt-4">
                      <span className="text-muted">
                        {best ? (
                          <>
                            from <span className="font-display text-xl tabular-nums text-navy">{formatGBP(best.priceGBP)}</span> pp
                          </>
                        ) : (
                          "Fares on request"
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-primary">
                        {best ? "View fare" : "Get a quote"}
                        <span className="sr-only"> for flights to {a.city}</span>
                        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Travel guide (tabs; every panel is in the HTML) ---------- */}
      {tabs.length > 0 && (
        <section id="guide" aria-labelledby="guide-title" className="scroll-mt-20 bg-mist py-16 sm:py-24">
          <div className="container-site">
            <SectionHeading
              id="guide-title"
              eyebrow="Travel guide"
              title={`Flying to ${c.name}: what to know`}
              intro="Short, practical notes from our UK team. Pick a topic."
            />
            <GuideTabs tabs={tabs} icons={tabIcons} />
          </div>
        </section>
      )}

      {/* ---------- FAQs ---------- */}
      <FaqSection
        sectionId="country-faqs"
        id="country-faqs-title"
        eyebrow="FAQs"
        title={`Flights to ${c.name}: your questions`}
        intro="Can't see your question? Our London team is happy to help."
        faqs={faqs}
        group={`${c.slug}-faqs`}
        className="bg-white py-16 sm:py-24"
        aside={
          <div className="mt-4">
            <SectionCta href={quoteHref} variant="outline">Ask our team</SectionCta>
          </div>
        }
      />

      {/* ---------- Related destinations ---------- */}
      <section aria-labelledby="related-title" className="bg-white pb-16 sm:pb-24">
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

      <CountryCta country={c} placeName={placeName} quoteHref={quoteHref} />

      {/* Phones/tablets: quote always one tap away (hidden over the hero, the closing band and the footer). */}
      <CountryStickyCta countryName={c.name} quoteHref={quoteHref} />
      <HashScrollFix />
    </main>
  );
}
