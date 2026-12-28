import FlightPlanning from "@/components/flight-details/FlightPlanning";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Accessibility,
  ArrowRight,
  Armchair,
  Baby,
  CalendarDays,
  Clock,
  Luggage,
  MapPin,
  Phone,
  RefreshCw,
  Route,
  ShieldCheck,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import FaqSection from "@/components/faq/FaqSection";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { FloatingPlane, PurposeSteps } from "@/components/purposes/PurposeVisuals";
import SeasonHero from "@/components/seasons/SeasonHero";
import { routes, siteConfig } from "@/config/site";
import { countryForAirport, countryPath } from "@/data/countries";
import { travelPurposes } from "@/data/home";
import { purposeGuideById, purposeGuides, purposePath, type PurposeIcon } from "@/data/purpose-guides";
import { breadcrumbLd, openGraphFor } from "@/lib/seo";
import { airportByCode } from "@/lib/search";
import { jsonLd } from "@/lib/utils";

/**
 * Travel-purpose pages, e.g. /flights-for/family (rebuilt 15 Dec 2026: image-led, very little text, animated).
 * Order: hero + form → four quick tiles → destination photo cards → animated steps → closing photo band → FAQs →
 * other purposes as photo tiles. Content: src/data/purpose-guides.ts. No fares or availability are stated; every CTA is
 * a quote request carrying `?purpose=<id>`.
 */
export function generateStaticParams() {
  return purposeGuides.map((g) => ({ purpose: g.id }));
}

export async function generateMetadata({ params }: PageProps<"/flights-for/[purpose]">): Promise<Metadata> {
  const { purpose: id } = await params;
  const g = purposeGuideById(id);
  if (!g) return { title: "Page not found", robots: { index: false, follow: true } };
  return {
    title: g.seo.title,
    description: g.seo.description,
    alternates: { canonical: purposePath(id) },
    openGraph: openGraphFor(purposePath(id), {
      title: `${g.seo.title} | ${siteConfig.name}`,
      description: g.seo.description,
      images: [{ url: g.image, alt: g.imageAlt }],
    }),
  };
}

const tipIcons: Record<PurposeIcon, LucideIcon> = {
  users: Users,
  calendar: CalendarDays,
  luggage: Luggage,
  shield: ShieldCheck,
  clock: Clock,
  refresh: RefreshCw,
  armchair: Armchair,
  route: Route,
  pin: MapPin,
  accessibility: Accessibility,
  baby: Baby,
  user: User,
};

export default async function FlightsForPurposePage({ params }: PageProps<"/flights-for/[purpose]">) {
  const { purpose: id } = await params;
  const guide = purposeGuideById(id);
  const purpose = travelPurposes.find((p) => p.id === id);
  if (!guide || !purpose) notFound();

  const quoteHref = `${routes.quote}?purpose=${purpose.id}`;
  const { phone, phoneIntl } = siteConfig.contact;
  const destinations = (guide.destinations ?? []).map((d) => ({
    ...d,
    city: airportByCode(d.code)?.city ?? d.code,
    country: countryForAirport(d.code),
  }));
  const others = purposeGuides.filter((g) => g.id !== purpose.id);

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
            { name: purpose.title, path: purposePath(purpose.id) },
          ]),
        )}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      <SeasonHero
        crumbs={[{ label: "Home", href: "/" }, { label: purpose.title }]}
        title={guide.h1}
        highlight={guide.h1Highlight}
        months={purpose.title}
        pillIcon={Route}
        intro={guide.intro}
        image={guide.image}
        imageAlt={guide.imageAlt}
        defaultValues={{ notes: purpose.note }}
      />

      {/* Quick tiles: icon, two words, one line. */}
      <section aria-labelledby="purpose-tips-title" className="bg-white py-12 sm:py-16">
        <div className="container-site">
          <h2 id="purpose-tips-title" className="sr-only">
            Planning tips: {purpose.title}
          </h2>
          <StaggerList className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {guide.tips.map((t) => {
              const Icon = tipIcons[t.icon];
              return (
                <StaggerItem key={t.title} lift className="group">
                  <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-accent-soft via-white to-white p-5 ring-1 ring-line sm:p-6">
                    <span aria-hidden className="absolute -right-6 -top-6 size-24 rounded-full bg-primary/10 transition-transform duration-500 group-hover:scale-150 motion-reduce:transition-none" />
                    <span aria-hidden className="relative flex size-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/25 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none">
                      <Icon className="size-7" />
                    </span>
                    <h3 className="relative mt-4 font-display text-lg leading-tight text-navy sm:text-xl">{t.title}</h3>
                    <p className="relative mt-1 text-sm leading-5 text-muted">{t.text}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerList>
        </div>
      </section>

      {/* Destination photo cards. */}
      {destinations.length > 0 && (
        <section aria-labelledby="purpose-places-title" className="bg-mist py-14 sm:py-20">
          <div className="container-site">
            <SectionHeading
              id="purpose-places-title"
              eyebrow="Popular with our customers"
              title="Where people fly"
              action={<SectionCta href={quoteHref} variant="outline">Ask about another place</SectionCta>}
            />
            <StaggerList className={`grid grid-cols-2 gap-3 sm:gap-4 ${destinations.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {destinations.map((d) => (
                <StaggerItem key={d.code} className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-navy shadow-lg shadow-navy/10">
                  {d.country?.image && (
                    <Image
                      src={d.country.image}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 16rem, (min-width: 640px) 33vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none"
                    />
                  )}
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/25 to-transparent" />
                  {d.country && (
                    <Link
                      href={countryPath(d.country)}
                      className="absolute left-3 top-3 z-10 inline-flex min-h-8 items-center gap-1 rounded-full bg-white px-3 text-xs font-bold text-navy shadow-md hover:bg-accent-soft"
                    >
                      {d.country.name}
                      <span className="sr-only"> flights</span>
                    </Link>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                    <p className="font-display text-2xl leading-none sm:text-3xl">
                      {d.city} <span className="text-base text-accent">{d.code}</span>
                    </p>
                    <p className="mt-1 text-sm text-white/85">{d.note}</p>
                    <Link
                      href={`${quoteHref}&to=${d.code}`}
                      className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-bold text-white transition-colors after:absolute after:inset-0 hover:bg-primary-strong"
                    >
                      Get a quote
                      <span className="sr-only"> to {d.city}</span>
                      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </Link>
                  </div>
                </StaggerItem>
              ))}
            </StaggerList>
          </div>
        </section>
      )}

      {/* Steps with a line that draws itself. */}
      <section aria-labelledby="purpose-steps-title" className="bg-white py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading id="purpose-steps-title" eyebrow="How it works" title="Three simple steps" action={<SectionCta href={quoteHref}>Get a flight quote</SectionCta>} />
          <PurposeSteps />
        </div>
      </section>

      {/* Closing photo band. */}
      <section data-hide-sticky-cta aria-labelledby="purpose-cta-title" className="bg-white px-4 pb-14 sm:pb-20">
        <Reveal>
          <div className="relative isolate mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] text-white sm:rounded-[2.5rem]">
            <Image src={guide.image} alt="" fill sizes="(min-width: 1280px) 80rem, 100vw" className="-z-20 object-cover" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/65 to-navy-deep/35 sm:bg-gradient-to-r sm:from-navy-deep/92 sm:via-navy-deep/65 sm:to-transparent" />
            <FloatingPlane className="absolute right-[8%] top-10 hidden size-16 text-white/70 lg:block" />
            <div className="container-site py-16 sm:py-24">
              <h2 id="purpose-cta-title" className="max-w-xl text-balance font-display text-4xl leading-tight [text-shadow:0_2px_18px_rgba(0,0,0,0.35)] sm:text-5xl">
                {guide.ctaTitle}
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={quoteHref} className="group inline-flex min-h-13 items-center gap-2.5 rounded-full bg-primary px-7 text-base font-bold text-white hover:bg-primary-strong">
                  Get a flight quote
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </Link>
                <a
                  href={`tel:${phoneIntl}`}
                  className="inline-flex min-h-13 items-center gap-2.5 rounded-full border-2 border-white/60 bg-navy/30 px-6 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
                >
                  <Phone aria-hidden className="size-4 text-accent" /> {phone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <FlightPlanning href={quoteHref} image={guide.image} />
      <FaqSection id="purpose-faqs-title" title={`${purpose.title} FAQs`} faqs={guide.faqs} group={`${purpose.id}-faqs`} />

      {/* Other purposes as photo tiles. */}
      <section aria-labelledby="purpose-more-title" className="bg-white py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading id="purpose-more-title" eyebrow="More ways we help" title="Planning a different trip?" />
          <StaggerList className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {others.map((g) => {
              const p = travelPurposes.find((x) => x.id === g.id)!;
              return (
                <StaggerItem key={g.id} className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy lg:aspect-[3/4]">
                  <Image src={g.image} alt="" fill sizes="(min-width: 1024px) 14rem, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none" />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/30 to-transparent" />
                  <Link href={purposePath(g.id)} className="absolute inset-0 flex items-end p-4 text-white after:absolute after:inset-0">
                    <span className="inline-flex items-center gap-1.5 font-display text-lg leading-tight">
                      {p.title}
                      <ArrowRight aria-hidden className="size-4 shrink-0 text-accent transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerList>
        </div>
      </section>
    </main>
  );
}
