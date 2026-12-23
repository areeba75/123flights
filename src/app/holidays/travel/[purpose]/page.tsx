import type { Metadata } from "next";
import FlightHeroImage from "@/components/flights/FlightHeroImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import HolidayEnquiryForm from "@/components/holidays/HolidayEnquiryForm";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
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
    description: purpose.intro,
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
      <section className="bg-navy-deep text-white" aria-labelledby="purpose-title">
        <div className="container-site grid items-center gap-7 py-7 sm:py-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <Link href="/holidays" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline">
              <ArrowLeft aria-hidden className="size-4" /> All holidays
            </Link>
            <h1 id="purpose-title" className="mt-5 text-balance font-display text-4xl leading-tight sm:text-6xl">{purpose.title}</h1>
            <p className="mt-4 max-w-md text-lg leading-8 text-white/85">{purpose.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <SectionCta href="#ideas" tone="dark" variant="outline">Explore trip ideas</SectionCta>
              <SectionCta href={`#${HOLIDAY_FORM_ID}`}>Plan my trip</SectionCta>
            </div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl lg:aspect-[4/3]">
            <FlightHeroImage src={purpose.image} alt="" sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover object-[center_35%]" />
          </div>
        </div>
      </section>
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
      <div className="container-site grid items-start gap-8 py-14 sm:py-20 lg:grid-cols-[2fr_3fr] lg:gap-16">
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
        <div id={HOLIDAY_FORM_ID} className="scroll-mt-24 rounded-3xl border border-line bg-white p-5 sm:p-7">
          <HolidayEnquiryForm tripHeading="Plan your trip" tripIntro={purpose.planning} />
        </div>
      </div>
      <FaqSection id="purpose-faq" eyebrow={purpose.title} title="Frequently asked questions" group={purpose.id} faqs={guide.faqs} />
    </main>
  );
}
