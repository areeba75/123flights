import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BedDouble, CalendarDays, Clock, Landmark, Languages, MapPin, Banknote } from "lucide-react";
import CountryBestFor from "@/components/destinations/CountryBestFor";
import CountryCard from "@/components/destinations/CountryCard";
import CountryCta from "@/components/destinations/CountryCta";
import CountryExplore from "@/components/destinations/CountryExplore";
import CountryHero from "@/components/destinations/CountryHero";
import CountryStickyCta from "@/components/destinations/CountryStickyCta";
import CountryWhyVisit from "@/components/destinations/CountryWhyVisit";
import HashScrollFix from "@/components/destinations/HashScrollFix";
import FaqSection from "@/components/faq/FaqSection";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import HolidayEnquiryForm from "@/components/holidays/HolidayEnquiryForm";
import { countries, countryAirports, countryBySlug, countryPath, countryRegion, holidayPath } from "@/data/countries";
import { exploreFor } from "@/data/country-explore";
import { holidayGuideFor } from "@/data/holiday-country-guides";
import { holidayStyles } from "@/data/holidays";
import { HOLIDAY_FORM_ID } from "@/lib/holiday-prefill";
import { breadcrumbLd, openGraphFor } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

/**
 * HOLIDAY country page (/holidays/destinations/<slug>, 8 Dec 2026). Independent from the FLIGHT page
 * (/flights-to/<slug>): its own title, description, H1, breadcrumb, FAQs and copy (src/data/holiday-country-guides.ts),
 * and the holiday enquiry form (/api/holiday-enquiry). No fares, schedules or airline routes here.
 * Order: hero → snapshot → Why visit → Top places → holiday styles + itineraries → experiences (Best for) →
 * where to stay + best time → holiday form → FAQs → related holidays → flights cross-link → closing band.
 */
export function generateStaticParams() {
  return countries.filter((c) => holidayGuideFor(c.slug) && exploreFor(c.slug)).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/holidays/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = countryBySlug(slug);
  const guide = holidayGuideFor(slug);
  if (!c || !guide) return { title: "Destination not found", robots: { index: false, follow: true } };
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: holidayPath(c) },
    ...(c.contentReady ? {} : { robots: { index: false, follow: true } }),
    openGraph: openGraphFor(holidayPath(c), c.image ? { images: [{ url: c.image, alt: c.imageAlt ?? "" }] } : {}),
  };
}

const FORM_HREF = `#${HOLIDAY_FORM_ID}`;

export default async function HolidayCountryPage({ params }: PageProps<"/holidays/destinations/[slug]">) {
  const { slug } = await params;
  const c = countryBySlug(slug);
  const guide = holidayGuideFor(slug);
  const explore = exploreFor(slug);
  if (!c || !guide || !explore) notFound();

  const region = countryRegion(c);
  const placeName = /^United /.test(c.name) ? `the ${c.name}` : c.name;
  const styles = guide.styles.map((k) => holidayStyles.find((s) => s.key === k)).filter((s) => s != null);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Holidays & Destinations", path: "/holidays" },
    { name: `${c.name} holidays`, path: holidayPath(c) },
  ];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const sameRegion = countries.filter((x) => x.slug !== c.slug && countryRegion(x) === region && holidayGuideFor(x.slug));
  const related = [...sameRegion, ...countries.filter((x) => x.slug !== c.slug && !sameRegion.includes(x) && holidayGuideFor(x.slug))].slice(0, 4);

  const snapshot = [
    { icon: CalendarDays, label: "Best time to go", value: explore.snapshot.bestTime },
    { icon: Clock, label: "Time zone", value: explore.snapshot.timeZone },
    { icon: Landmark, label: "Capital", value: c.facts.capital },
    { icon: Banknote, label: "Currency", value: c.facts.currency },
    { icon: Languages, label: "Language", value: c.facts.language },
  ];
  const onThisPage = [
    { href: "#why-visit", label: "Why visit" },
    { href: "#explore", label: "Places" },
    { href: "#itineraries", label: "Itineraries" },
    { href: "#stay", label: "Where to stay" },
    { href: FORM_HREF, label: "Plan my holiday" },
    { href: "#holiday-faqs", label: "FAQs" },
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(crumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      <CountryHero
        variant="holiday"
        country={c}
        isAfrica={region === "Africa"}
        airports={countryAirports(c)}
        quoteHref={FORM_HREF}
        ctaLabel="Plan my holiday"
        intro={`${guide.headline}. ${guide.intro}`}
        places={explore.places.map((p) => ({ name: p.name, photo: p.photo }))}
      />

      {/* ---------- Snapshot strip + in-page links ---------- */}
      <div className="container-site relative z-10 -mt-14 sm:-mt-16">
        <div className="rounded-[1.75rem] bg-white p-5 shadow-2xl shadow-navy/10 ring-1 ring-line/70 sm:p-7">
          <h2 className="sr-only">{c.name} holiday essentials</h2>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-0 lg:divide-x lg:divide-line">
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

      <CountryWhyVisit country={c.name} data={explore} />
      <CountryExplore country={c.name} data={explore} />

      {/* ---------- Holiday styles + sample itineraries ---------- */}
      <section id="itineraries" aria-labelledby="itineraries-title" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <div className="container-site">
          <SectionHeading
            id="itineraries-title"
            eyebrow="Holiday ideas"
            title={`Ways to holiday in ${placeName}`}
            intro="Suggested routes to start from. We tailor every trip to your dates, budget and pace."
            action={<SectionCta href={FORM_HREF} variant="outline">Plan my holiday</SectionCta>}
          />
          {styles.length > 0 && (
            <ul aria-label={`Holiday styles that suit ${c.name}`} className="mb-8 flex flex-wrap gap-2">
              {styles.map(({ key, label, icon: Icon }) => (
                <li key={key} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-accent-soft px-4 text-sm font-semibold text-navy">
                  <Icon aria-hidden className="size-4 text-primary" /> {label}
                </li>
              ))}
            </ul>
          )}
          <ul className="grid gap-4 md:grid-cols-2">
            {guide.itineraries.map((it) => (
              <li key={it.title} className="flex flex-col rounded-3xl border border-line bg-white p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Suggested · {it.length}</p>
                <h3 className="mt-2 font-display text-2xl leading-tight text-navy">{it.title}</h3>
                <ol aria-label="Stops" className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-navy">
                  {it.stops.map((s, i) => (
                    <li key={s} className="inline-flex items-center gap-2">
                      {i > 0 && <ArrowRight aria-hidden className="size-3.5 text-muted" />}
                      <MapPin aria-hidden className="size-3.5 text-primary" />
                      {s}
                    </li>
                  ))}
                </ol>
                <p className="mt-3 text-sm leading-6 text-muted">{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CountryBestFor country={c.name} data={explore} />

      {/* ---------- Where to stay + best time ---------- */}
      <section id="stay" aria-labelledby="stay-title" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <SectionHeading id="stay-title" eyebrow="Where to stay" title={`Choosing where to stay in ${placeName}`} />
            <ul className="space-y-3">
              {guide.stay.map((s) => (
                <li key={s} className="flex gap-3 rounded-2xl bg-mist p-4 text-sm leading-6 text-navy">
                  <BedDouble aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="self-start rounded-3xl bg-navy p-6 text-white sm:p-8">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-accent">
              <CalendarDays aria-hidden className="size-4" /> Best time to go
            </h3>
            <p className="mt-3 font-display text-3xl leading-tight">{explore.snapshot.bestTime}</p>
            <p className="mt-3 text-sm leading-6 text-white/80">
              Weather varies by region, so tell us where you would like to go and we will suggest the best dates.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Holiday enquiry form ---------- */}
      <section aria-labelledby="holiday-form-title" data-hide-sticky-cta className="bg-mist py-16 sm:py-24">
        <div className="container-site grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-start">
          <SectionHeading
            id="holiday-form-title"
            eyebrow="Plan my holiday"
            title={`Tell us about your ${c.name} holiday`}
            intro="Share your dates and ideas, and a UK travel specialist will send suggestions and prices. Free and no obligation."
          />
          <div id={HOLIDAY_FORM_ID} className="scroll-mt-24 rounded-3xl bg-white p-5 shadow-2xl shadow-navy/10 ring-1 ring-line sm:p-6">
            <HolidayEnquiryForm defaultDestination={c.name} />
          </div>
        </div>
      </section>

      <FaqSection
        sectionId="holiday-faqs"
        id="holiday-faqs-title"
        eyebrow="FAQs"
        title={`${c.name} holidays: your questions`}
        intro="Can't see your question? Our London team is happy to help."
        faqs={guide.faqs}
        group={`${c.slug}-holiday-faqs`}
        className="bg-white py-16 sm:py-24"
        aside={
          <div className="mt-4">
            <SectionCta href={FORM_HREF} variant="outline">Plan my holiday</SectionCta>
          </div>
        }
      />

      {/* ---------- Related holiday destinations ---------- */}
      <section aria-labelledby="related-title" className="bg-white pb-16 sm:pb-24">
        <div className="container-site">
          <SectionHeading
            id="related-title"
            eyebrow="More holidays"
            title={region === "Africa" ? "More holidays in Africa" : "More holiday destinations"}
            action={<SectionCta href="/holidays#destinations" variant="outline">All destinations</SectionCta>}
          />
          <ul aria-label="More holiday destinations" tabIndex={0} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 outline-offset-4 sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {related.map((r) => (
              <li key={r.slug} className="w-[78%] shrink-0 snap-start sm:w-auto">
                <CountryCard country={r} holiday />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- The separate flight journey for this country ---------- */}
      <section aria-labelledby="flights-link-title" className="bg-white pb-10">
        <div className="container-site">
          <Link
            href={countryPath(c)}
            className="group flex flex-col gap-2 rounded-3xl border border-line bg-accent-soft/50 p-6 transition-colors hover:border-primary/40 sm:flex-row sm:items-center sm:justify-between"
          >
            <span>
              <span id="flights-link-title" className="block font-display text-xl text-navy">Only need flights to {placeName}?</span>
              <span className="block text-sm text-muted">Airports, airlines and starting-from fares from the UK.</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold text-primary">
              Flights to {c.name} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>

      <CountryCta country={c} placeName={placeName} quoteHref={FORM_HREF} holiday />

      <CountryStickyCta countryName={c.name} quoteHref={FORM_HREF} title={`${c.name} holidays`} ctaLabel="Plan my holiday" />
      <HashScrollFix />
    </main>
  );
}
