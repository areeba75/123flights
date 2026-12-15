import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock, Headset, Landmark, Languages, MapPin, Banknote, Phone } from "lucide-react";
import CountryBestFor from "@/components/destinations/CountryBestFor";
import CountryCard from "@/components/destinations/CountryCard";
import CountryCta from "@/components/destinations/CountryCta";
import CountryExplore from "@/components/destinations/CountryExplore";
import CountryHero from "@/components/destinations/CountryHero";
import CountryStickyCta from "@/components/destinations/CountryStickyCta";
import CountryWhyVisit from "@/components/destinations/CountryWhyVisit";
import HashScrollFix from "@/components/destinations/HashScrollFix";
import FaqHelpCard from "@/components/faq/FaqHelpCard";
import FaqSection from "@/components/faq/FaqSection";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import HolidayEnquiryForm from "@/components/holidays/HolidayEnquiryForm";
import HolidaySectionBackdrop, { holidayFullPhotoSectionClass, holidayPhotoSectionClass } from "@/components/holidays/HolidaySectionBackdrop";
import { siteConfig } from "@/config/site";
import { countries, countryAirports, countryBySlug, countryPath, countryRegion, holidayPath } from "@/data/countries";
import { exploreFor } from "@/data/country-explore";
import { explorePhotos } from "@/data/explore-photos";
import { holidayGuideFor } from "@/data/holiday-country-guides";
import { holidayStyles } from "@/data/holidays";
import { HOLIDAY_FORM_ID } from "@/lib/holiday-prefill";
import { breadcrumbLd, openGraphFor } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

/**
 * HOLIDAY country page (/holidays/<slug>, 8 Dec 2026). Independent from the FLIGHT page
 * (/flights-to/<slug>): its own title, description, H1, breadcrumb, FAQs and copy (src/data/holiday-country-guides.ts),
 * and the holiday enquiry form (/api/holiday-enquiry). No fares, schedules or airline routes here.
 * Order: hero → snapshot → Why visit → Top places → holiday styles + itineraries → experiences (Best for) →
 * where to stay + best time → holiday form → FAQs → related holidays → flights cross-link → closing band.
 */
export function generateStaticParams() {
  return countries.filter((c) => holidayGuideFor(c.slug) && exploreFor(c.slug)).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/holidays/[slug]">): Promise<Metadata> {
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

export default async function HolidayCountryPage({ params }: PageProps<"/holidays/[slug]">) {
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

  const [experiencesBackdrop, enquiryBackdrop, relatedBackdrop] = [
    ...new Set([
      ...guide.stay.map(({ photo }) => explorePhotos[photo].src),
      ...explore.places.map(({ photo }) => photo.src),
    ]),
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
      <section id="itineraries" aria-labelledby="itineraries-title" className="scroll-mt-20 bg-accent-soft py-14 lg:py-20">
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
                <li key={key} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-navy">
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

      <CountryBestFor country={c.name} data={explore} backdrop={experiencesBackdrop} />

      {/* ---------- Where to stay + best time ---------- */}
      <section id="stay" aria-labelledby="stay-title" className="scroll-mt-20 bg-white py-14 lg:py-20">
        <div className="container-site">
          <h2 id="stay-title" className="text-balance font-display text-3xl leading-tight tracking-tight text-navy sm:text-4xl">
            Where to stay in {placeName}
          </h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {guide.stay.map((stay) => {
              const photo = explorePhotos[stay.photo];
              return (
                <li key={stay.title} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white">
                  <div className="relative aspect-video overflow-hidden bg-mist">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1280px) 20rem, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="font-display text-xl leading-tight text-navy">{stay.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{stay.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-mist p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-primary">
                <CalendarDays className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-lg leading-tight text-navy">Best time to go: {explore.snapshot.bestTime}</h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
                  {guide.staySeasonNote}
                </p>
              </div>
            </div>
            <SectionCta href={FORM_HREF}>Plan my holiday</SectionCta>
          </div>
        </div>
      </section>

      {/* ---------- Holiday enquiry form ---------- */}
      <section aria-labelledby="holiday-form-title" data-hide-sticky-cta className={holidayFullPhotoSectionClass}>
        <HolidaySectionBackdrop full src={enquiryBackdrop ?? experiencesBackdrop} />
        <div className="container-site">
          <div id={HOLIDAY_FORM_ID} className="mx-auto max-w-3xl scroll-mt-24 rounded-2xl border border-line bg-white p-4 shadow-xl shadow-black/20 sm:p-6">
            <HolidayEnquiryForm
              defaultDestination={c.name}
              headingId="holiday-form-title"
              tripHeading={`Plan your ${c.name} holiday`}
              tripIntro="Share your plans for ideas and prices from a UK travel specialist. Free, with no obligation."
            />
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
        className="bg-accent-soft py-14 lg:py-20"
        asidePlacement="side"
        aside={
          <FaqHelpCard
            lead={<Headset aria-hidden className="size-7 text-accent" />}
            title={`Planning a ${c.name} holiday?`}
            text="Share your dates and ideas and a UK specialist will send options. Free, no obligation."
            facts={{ label: "Top places", items: explore.places.slice(0, 3).map((p) => p.name) }}
          >
            <Link href={FORM_HREF} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-strong">
              Plan my holiday <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a
              href={`tel:${siteConfig.contact.phoneIntl}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-accent px-6 text-sm font-bold text-accent transition-colors hover:bg-white/10"
            >
              <Phone aria-hidden className="size-4" /> Speak to an expert
              <span className="sr-only">: call our London team on {siteConfig.contact.phone}</span>
            </a>
          </FaqHelpCard>
        }
      />

      {/* ---------- Related holiday destinations ---------- */}
      <section aria-labelledby="related-title" className={holidayPhotoSectionClass}>
        <HolidaySectionBackdrop src={relatedBackdrop ?? experiencesBackdrop} />
        <div className="container-site">
          <SectionHeading
            id="related-title"
            eyebrow="More holidays"
            title={region === "Africa" ? "More holidays in Africa" : "More holiday destinations"}
            action={<SectionCta href="/holidays#destinations" variant="outline">All destinations</SectionCta>}
            className="lg:max-w-[52%] lg:flex-col lg:items-start"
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
      <section aria-labelledby="flights-link-title" className="bg-white py-10 lg:py-14">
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
