import type { Metadata } from "next";
import FlightHeroImage from "@/components/flights/FlightHeroImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import CountryHero, { HolidayActions } from "@/components/destinations/CountryHero";
import CountryStickyCta from "@/components/destinations/CountryStickyCta";
import SectionHeading from "@/components/home/SectionHeading";
import { holidayPurposePath, holidayPurposes } from "@/data/holiday-purposes";
import FaqSection from "@/components/faq/FaqSection";
import { purposeDetails } from "@/data/holiday-purpose-details";
import { countryBySlug, holidayPath } from "@/data/countries";
import { HOLIDAY_FORM_ID } from "@/lib/holiday-prefill";
import { breadcrumbLd, openGraphFor } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

export function generateStaticParams() {
  return holidayPurposes.map(({ id }) => ({ purpose: id }));
}

export async function generateMetadata({ params }: PageProps<"/holidays/travel/[purpose]">): Promise<Metadata> {
  const { purpose: id } = await params;
  const purpose = holidayPurposes.find((item) => item.id === id);
  if (!purpose) notFound();
  const path = holidayPurposePath(id);
  return {
    title: `${purpose.title} | Holiday Planning`,
    description: `${purpose.intro} ${purpose.planning}`,
    alternates: { canonical: path },
    openGraph: openGraphFor(path, { images: [{ url: purpose.image }] }),
  };
}

export default async function HolidayPurposePage({ params }: PageProps<"/holidays/travel/[purpose]">) {
  const { purpose: id } = await params;
  const purpose = holidayPurposes.find((item) => item.id === id);
  if (!purpose) notFound();

  const guide = purposeDetails[purpose.id];
  return (
    <main className="bg-mist">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Holidays", path: "/holidays" },
        { name: purpose.title, path: holidayPurposePath(id) },
      ]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: guide.faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      })} />
      <CountryHero title={purpose.title} image={purpose.image} intro={purpose.intro} planning={purpose.planning} />
      <section id="ideas" aria-labelledby="ideas-title" className="scroll-mt-20 bg-white py-14 sm:py-20">
        <div className="container-site">
          <SectionHeading id="ideas-title" eyebrow="Trip ideas" title={guide.heading} />
          <div className="grid gap-6 md:grid-cols-3">
            {guide.ideas.map(([slug, title, description]) => {
              const country = countryBySlug(slug);
              if (!country?.image) throw new Error(`Missing holiday destination: ${slug}`);
              return (
                <Link key={slug} href={holidayPath(country)} className="group flex flex-col overflow-hidden rounded-2xl border border-line hover:shadow-lg">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <FlightHeroImage src={country.image} alt="" sizes="(min-width: 768px) 33vw, 100vw" loading="lazy" fetchPriority="auto" className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl leading-tight text-navy">{title}</h3>
                    <p className="mb-5 mt-3 leading-7 text-muted">{description}</p>
                    <span className="mt-auto flex items-center justify-between gap-2 text-sm font-bold text-primary">
                      {country.name} holidays <ArrowRight aria-hidden className="size-5 shrink-0" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <div className="container-site grid items-start gap-8 py-14 sm:py-20 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <section aria-labelledby="checklist-title">
          <SectionHeading id="checklist-title" eyebrow="Planning checklist" title="What to include in your enquiry" />
          <ul className="space-y-5">
            {guide.checklist.map(item => (
              <li key={item} className="flex gap-4 leading-7 text-navy">
                <Check aria-hidden className="size-7 shrink-0 rounded-full bg-accent-soft p-1 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </section>
        <aside data-hide-sticky-cta className="rounded-2xl bg-navy p-6 text-white">
          <h2 className="mb-4 font-display text-2xl">Talk to our travel team</h2>
          <p className="mb-5 leading-relaxed">{purpose.planning}</p>
          <HolidayActions label="Plan my trip" />
        </aside>
      </div>
      <CountryStickyCta countryName={purpose.title} title={purpose.title} quoteHref={`#${HOLIDAY_FORM_ID}`} ctaLabel="Plan my trip" />
      <FaqSection id="purpose-faq" eyebrow={purpose.title} title="Frequently asked questions" group={purpose.id} faqs={guide.faqs} />
    </main>
  );
}
