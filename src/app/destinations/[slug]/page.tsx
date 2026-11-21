import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Banknote, ChevronDown, ChevronRight, Landmark, Languages, Phone, PlaneLanding } from "lucide-react";
import CountryCard, { CountryFlag } from "@/components/destinations/CountryCard";
import OfferCard from "@/components/flights/OfferCard";
import SampleNotice from "@/components/flights/SampleNotice";
import NeedAHand from "@/components/home/NeedAHand";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { routes, siteConfig } from "@/config/site";
import {
  countries,
  countryAirports,
  countryBySlug,
  countryPath,
  countryRegion,
  faqsFor,
  guideFor,
  type Country,
} from "@/data/countries";
import { worldwideImage } from "@/data/home";
import { countriesByRegion, fromFare, getCountryFares } from "@/lib/destinations";
import { formatDate, formatGBP } from "@/lib/format";
import { breadcrumbLd } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

const listCities = (c: Country) => {
  const cities = countryAirports(c).map((a) => a.city);
  return cities.length > 1 ? `${cities.slice(0, -1).join(", ")} and ${cities.at(-1)}` : (cities[0] ?? c.name);
};
const slugId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = countryBySlug(slug);
  if (!c) return { title: "Destination not found", robots: { index: false, follow: true } };
  const from = fromFare(await getCountryFares(c));
  const price = from ? `recent fares from ${formatGBP(from.priceGBP)} per person` : "recent fares";
  return {
    title: `Flights to ${c.name} from the UK`,
    // Keep within 160 characters (docs/SEO.md): drop "from our UK team" for long country names.
    description: [" from our UK team", ""]
      .map((team) => `Flights from the UK to ${c.name}: compare ${price}, airports and travel tips, then get a free quote${team} within hours.`)
      .find((d) => d.length <= 160),
    alternates: { canonical: countryPath(c) },
    // Indexed only once real content is in place (see src/data/countries.ts).
    robots: c.contentReady ? undefined : { index: false, follow: true },
    openGraph: c.image ? { images: [{ url: c.image, alt: c.imageAlt ?? "" }] } : undefined,
  };
}

export default async function CountryPage({ params }: PageProps<"/destinations/[slug]">) {
  const { slug } = await params;
  const c = countryBySlug(slug);
  if (!c) notFound();

  const fares = await getCountryFares(c);
  const from = fromFare(fares);
  const airports = countryAirports(c);
  const region = countryRegion(c);
  const guide = guideFor(c);
  const faqs = faqsFor(c);
  const mainCode = c.airports[0];
  const quoteHref = `${routes.quote}?to=${mainCode}`;
  const { phone, phoneIntl } = siteConfig.contact;

  // Related countries: same region first, then the rest (internal links for users and crawlers).
  const groups = countriesByRegion();
  const sameRegion = groups.find((g) => g.region === region)?.items.filter((x) => x.slug !== c.slug) ?? [];
  const related = [...sameRegion, ...countries.filter((x) => x.slug !== c.slug && !sameRegion.includes(x))].slice(0, 4);
  const relatedPrices = new Map(
    await Promise.all(related.map(async (r) => [r.slug, fromFare(await getCountryFares(r))?.priceGBP] as const)),
  );

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: c.name, path: countryPath(c) },
  ];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const facts = [
    { icon: Landmark, label: "Capital", value: c.facts.capital },
    { icon: Banknote, label: "Currency", value: c.facts.currency },
    { icon: Languages, label: "Language", value: c.facts.language },
    { icon: PlaneLanding, label: airports.length > 1 ? "Airports we quote" : "Airport we quote", value: airports.map((a) => `${a.city} (${a.code})`).join(", ") },
  ];
  const onThisPage = [
    { href: "#fares", label: "Fares" },
    { href: "#airports", label: "Airports" },
    { href: "#guide", label: "Travel guide" },
    { href: "#country-faqs", label: "FAQs" },
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(crumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      {/* ---------- Hero ---------- */}
      <section className="relative isolate overflow-hidden bg-navy pb-24 pt-6 text-white sm:pb-28 lg:pb-32">
        <Image
          src={c.image ?? worldwideImage}
          alt={c.image ? (c.imageAlt ?? "") : ""}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/65 to-navy/20" />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/70 via-transparent to-navy/30" />

        <div className="container-site">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-white/80">
              <li>
                <Link href="/" className="inline-flex min-h-11 items-center hover:text-white">Home</Link>
              </li>
              <li aria-hidden><ChevronRight className="size-3.5" /></li>
              <li>
                <Link href="/destinations" className="inline-flex min-h-11 items-center hover:text-white">Destinations</Link>
              </li>
              <li aria-hidden><ChevronRight className="size-3.5" /></li>
              <li aria-current="page" className="font-semibold text-white">{c.name}</li>
            </ol>
          </nav>

          <div className="mt-8 max-w-2xl sm:mt-14">
            <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <CountryFlag iso={c.iso} className="size-5 rounded-full ring-2 ring-white/80" />
              {region === "Africa" ? "Flights to Africa" : "Flights worldwide"}
            </p>
            <h1 className="mt-4 text-balance font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Flights to {c.name} from the UK
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/85 sm:text-lg">{c.intro}</p>

            {from && (
              <p className="mt-5 inline-flex flex-wrap items-baseline gap-x-2 rounded-2xl bg-white/10 px-4 py-2.5 text-sm backdrop-blur-md">
                <span className="text-white/80">Indicative fares from</span>
                <span className="font-display text-2xl tabular-nums">{formatGBP(from.priceGBP)}</span>
                <span className="text-white/80">per person · last checked {formatDate(from.lastChecked)}</span>
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={quoteHref}
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white shadow-lg shadow-primary/30 transition-colors hover:bg-primary-strong"
              >
                Get a flight quote
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={`tel:${phoneIntl}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Phone aria-hidden className="size-4" /> {phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Quick facts (overlaps the hero) + in-page links ---------- */}
      <div className="container-site relative z-10 -mt-14 sm:-mt-16">
        <div className="rounded-3xl border border-line bg-white p-5 shadow-xl shadow-navy/5 sm:p-6">
          <h2 className="sr-only">{c.name} at a glance</h2>
          <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-3">
                <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-primary">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold leading-snug text-navy">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <nav aria-label="On this page" className="mt-5 border-t border-line pt-4">
            <ul className="flex flex-wrap gap-2">
              {onThisPage.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-10 items-center rounded-full bg-mist px-4 text-sm font-semibold text-navy transition-colors hover:bg-accent-soft">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* ---------- Fares ---------- */}
      <section id="fares" aria-labelledby="fares-title" className="scroll-mt-20 bg-white py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading
            id="fares-title"
            eyebrow="Fares"
            title={`Flights to ${c.name}: recent fares`}
            intro="Indicative fares our team checked recently, per person. Prices change daily, so we confirm yours in a free quote."
            action={<SectionCta href={quoteHref} variant="outline">Quote my dates</SectionCta>}
          />
          <SampleNotice />
          {fares.length > 0 ? (
            <ul className="mt-5 grid gap-3">
              {fares.slice(0, 6).map((o, i) => (
                <li key={o.id}>
                  <OfferCard offer={o} tag={i === 0 ? "Lowest fare" : undefined} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-5 rounded-3xl border border-dashed border-line bg-mist p-6 sm:p-8">
              <p className="font-display text-xl text-navy">No recent fares listed for {c.name} yet</p>
              <p className="mt-2 max-w-xl text-muted">
                We still quote flights to {listCities(c)} and anywhere else in {c.name}. Tell us your dates and a UK
                agent will send you fares, usually within hours.
              </p>
              <Link href={quoteHref} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-strong">
                Get a flight quote <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ---------- Airports ---------- */}
      <section id="airports" aria-labelledby="airports-title" className="scroll-mt-20 bg-mist py-14 sm:py-20">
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
                <li key={a.code} className="flex flex-col rounded-3xl border border-line bg-white p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl text-navy">{a.city}</h3>
                      <p className="mt-0.5 text-sm text-muted">{a.name === a.city ? `${a.city} airport` : `${a.name} Airport`}</p>
                    </div>
                    <span className="font-display text-3xl leading-none text-primary">{a.code}</span>
                  </div>
                  <div className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-4">
                    <p className="text-sm text-muted">
                      {best ? (
                        <>
                          from <span className="font-display text-xl tabular-nums text-navy">{formatGBP(best.priceGBP)}</span> pp
                        </>
                      ) : (
                        "Fares on request"
                      )}
                    </p>
                    <Link
                      href={best ? `/flights/${best.id}` : `${routes.quote}?to=${a.code}`}
                      className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-navy/15 px-4 text-sm font-bold text-navy transition-colors hover:border-navy"
                    >
                      {best ? "View fare" : "Get a quote"}
                      <span className="sr-only"> for flights to {a.city}</span>
                      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Travel guide (the SEO content area) ---------- */}
      <section id="guide" aria-labelledby="guide-title" className="scroll-mt-20 bg-white py-14 sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="In this guide" className="sticky top-24">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">In this guide</p>
              <ol className="mt-4 grid gap-1 border-l border-line">
                {guide.map((s) => (
                  <li key={s.heading}>
                    <a
                      href={`#${slugId(s.heading)}`}
                      className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-primary hover:text-navy"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article className="min-w-0 max-w-3xl">
            <SectionHeading id="guide-title" eyebrow="Travel guide" title={`Flying to ${c.name}: what to know`} className="mb-8 sm:mb-10" />
            <div className="grid gap-10">
              {guide.map((s) => (
                <div key={s.heading} id={slugId(s.heading)} className="scroll-mt-24">
                  <h3 className="font-display text-2xl text-navy">{s.heading}</h3>
                  {s.paragraphs.map((p, i) => (
                    <p key={i} className="mt-3 text-base leading-7 text-muted">
                      {p}
                    </p>
                  ))}
                  {s.points && (
                    <ul className="mt-4 grid gap-2 pl-5 text-base leading-7 text-muted marker:text-primary [list-style:disc]">
                      {s.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* ---------- FAQs ---------- */}
      <section id="country-faqs" aria-labelledby="country-faqs-title" className="scroll-mt-20 bg-mist py-14 sm:py-20">
        <div className="container-site grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <SectionHeading
            id="country-faqs-title"
            eyebrow="FAQs"
            title={`Flights to ${c.name}: your questions`}
            intro="Can't see your question? Our London team is happy to help."
            action={<SectionCta href={quoteHref}>Ask our team</SectionCta>}
            className="md:flex-col md:items-start"
          />
          <div className="divide-y divide-line self-start rounded-2xl border border-line bg-white">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0} className="group px-5 sm:px-6">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-base text-navy sm:text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown aria-hidden className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-5 text-base leading-7 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Related destinations ---------- */}
      <section aria-labelledby="related-title" className="bg-white py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading
            id="related-title"
            eyebrow="More destinations"
            title={region === "Africa" ? "More flights to Africa" : "More destinations worldwide"}
            action={<SectionCta href="/destinations" variant="outline">All destinations</SectionCta>}
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <li key={r.slug}>
                <CountryCard country={r} fromPrice={relatedPrices.get(r.slug)} />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">*Indicative economy fares per person, recently checked.</p>
        </div>
      </section>

      <NeedAHand />
    </main>
  );
}
