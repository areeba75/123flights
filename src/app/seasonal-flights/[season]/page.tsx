import FlightPlanning from "@/components/flight-details/FlightPlanning";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MapPin } from "lucide-react";
import FaqSection from "@/components/faq/FaqSection";
import GuideSteps from "@/components/seasons/GuideSteps";
import SeasonHero from "@/components/seasons/SeasonHero";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { routes, siteConfig } from "@/config/site";
import { countryForAirport, countryPath } from "@/data/countries";
import { seasons } from "@/data/home";
import { seasonGuideById, seasonGuides, seasonPath } from "@/data/season-guides";
import { breadcrumbLd, openGraphFor } from "@/lib/seo";
import { airportByCode } from "@/lib/search";
import { jsonLd } from "@/lib/utils";

/**
 * Seasonal flight pages, e.g. /seasonal-flights/christmas: the detail page behind each card of the homepage
 * "Plan around the holidays" band. Content: src/data/season-guides.ts (+ dates/destinations from `seasons`).
 * No fares or availability are stated; every CTA is a quote request carrying `?season=<id>`.
 */
export function generateStaticParams() {
  return seasonGuides.map((g) => ({ season: g.id }));
}

export async function generateMetadata({ params }: PageProps<"/seasonal-flights/[season]">): Promise<Metadata> {
  const { season: id } = await params;
  const g = seasonGuideById(id);
  if (!g) return { title: "Page not found", robots: { index: false, follow: true } };
  const season = seasons.find((s) => s.id === id)!;
  return {
    title: g.seo.title,
    description: g.seo.description,
    alternates: { canonical: seasonPath(id) },
    openGraph: openGraphFor(seasonPath(id), {
      title: `${g.seo.title} | ${siteConfig.name}`,
      description: g.seo.description,
      images: [{ url: season.image, alt: g.imageAlt }],
    }),
  };
}

export default async function SeasonalFlightsPage({ params }: PageProps<"/seasonal-flights/[season]">) {
  const { season: id } = await params;
  const guide = seasonGuideById(id);
  const season = seasons.find((s) => s.id === id);
  if (!guide || !season) notFound();

  const quoteHref = `${routes.quote}?season=${season.id}`;
  const destinations = season.destinations.map((code) => {
    const airport = airportByCode(code);
    const country = countryForAirport(code);
    return { code, city: airport?.city ?? code, country, note: guide.destinationNotes[code] };
  });
  const others = seasons.filter((s) => s.id !== season.id);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: season.title, path: seasonPath(season.id) },
          ]),
        )}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      <SeasonHero
        crumbs={[{ label: "Home", href: "/" }, { label: season.title }]}
        title={guide.h1.replace(/ flights from the UK$/, "")}
        highlight="flights from the UK"
        months={season.months}
        intro={guide.intro}
        image={season.image}
        imageAlt={guide.imageAlt}
        defaultValues={{ notes: `Travel season: ${season.title} (${season.months})` }}
      />

      {/* Tips */}
      <section aria-labelledby="season-tips-title" className="bg-white py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading
            id="season-tips-title"
            eyebrow={season.months}
            title={guide.highlightsTitle}
            action={<SectionCta href={quoteHref}>Get a flight quote</SectionCta>}
          />
          <Reveal>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {guide.highlights.map((h) => (
                <li key={h.title} className="rounded-2xl border border-line bg-mist p-5">
                  <span aria-hidden className="flex size-9 items-center justify-center rounded-xl bg-white text-primary shadow-sm shadow-navy/5">
                    <Check className="size-5" />
                  </span>
                  <h3 className="mt-3 font-display text-lg leading-tight text-navy">{h.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{h.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Destinations */}
      <section aria-labelledby="season-places-title" className="bg-mist py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading
            id="season-places-title"
            eyebrow="Popular with our customers"
            title={`Where people fly for ${season.title}`}
            intro="Tell us your route and dates and we will check these and other destinations for you."
            action={<SectionCta href={quoteHref} variant="outline">Ask about another destination</SectionCta>}
          />
          <Reveal>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {destinations.map((d) => (
                <li key={d.code} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm shadow-navy/5">
                  {d.country?.image && (
                    <div className="relative aspect-[16/10] bg-navy">
                      <Image
                        src={d.country.image}
                        alt={d.country.imageAlt ?? ""}
                        fill
                        sizes="(min-width: 1280px) 16rem, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="flex items-center gap-2 font-display text-xl text-navy">
                      <MapPin aria-hidden className="size-4 shrink-0 text-primary" />
                      {d.city}
                      <span className="text-sm font-bold text-primary-strong">{d.code}</span>
                    </h3>
                    {d.note && <p className="mt-2 text-sm leading-6 text-muted">{d.note}</p>}
                    <div className="mt-auto flex flex-col gap-2 pt-4">
                      <Link
                        href={`${quoteHref}&to=${d.code}`}
                        className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-primary px-4 text-sm font-bold text-white hover:bg-primary-strong"
                      >
                        Get a quote
                        <span className="sr-only"> to {d.city}</span>
                        <ArrowRight aria-hidden className="size-4" />
                      </Link>
                      {d.country && (
                        <Link href={countryPath(d.country)} className="inline-flex min-h-11 items-center justify-center text-sm font-bold text-primary-strong hover:underline">
                          Flights to {d.country.name}
                        </Link>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <GuideSteps id="season-steps-title" quoteHref={quoteHref} />

      <FlightPlanning href={quoteHref} image={season.image} />
      <FaqSection id="season-faqs-title" title={`${season.title} FAQs`} faqs={guide.faqs} group={`${season.id}-faqs`} />

      {/* Other seasons */}
      <section aria-labelledby="season-more-title" className="bg-white py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading id="season-more-title" eyebrow="More dates" title="Planning another time of year?" />
          <ul className="grid gap-4 sm:grid-cols-3">
            {others.map((s) => (
              <li key={s.id}>
                <Link
                  href={seasonPath(s.id)}
                  className="group relative flex h-full min-h-40 flex-col justify-end overflow-hidden rounded-2xl bg-navy p-5 text-white"
                >
                  <Image src={s.image} alt="" fill sizes="(min-width: 640px) 30vw, 100vw" className="object-cover opacity-70 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/30 to-transparent" />
                  <span className="relative text-xs font-bold uppercase tracking-wider text-accent">{s.months}</span>
                  <span className="relative mt-1 inline-flex items-center gap-1.5 font-display text-xl">
                    {s.title}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
