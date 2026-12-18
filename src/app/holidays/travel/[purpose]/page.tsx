import type { Metadata } from "next";
import FlightHeroImage from "@/components/flights/FlightHeroImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import HolidayEnquiryForm from "@/components/holidays/HolidayEnquiryForm";
import { SectionCta } from "@/components/home/SectionHeading";
import { holidayPurposePath, holidayPurposes } from "@/data/holiday-purposes";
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

  return (
    <main className="bg-mist">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Holidays", path: "/holidays" },
        { name: purpose.title, path: holidayPurposePath(id) },
      ]))} />
      <div className="container-site py-5 sm:pt-8 sm:pb-20">
        <Link href="/holidays" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary">
          <ArrowLeft aria-hidden className="size-4" /> All holidays
        </Link>
        <div className="mt-4 grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-10">
          <section aria-labelledby="purpose-title" className="overflow-hidden rounded-3xl border border-line bg-white">
            <div className="relative aspect-[4/3] bg-navy">
              <FlightHeroImage src={purpose.image} alt="" sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover object-[center_35%]" />
            </div>
            <div className="p-6 sm:p-8">
              <h1 id="purpose-title" className="text-balance font-display text-4xl leading-tight text-navy sm:text-5xl">{purpose.title}</h1>
              <p className="mt-3 text-base leading-7 text-muted">{purpose.intro}</p>
              <div className="mt-5 lg:hidden"><SectionCta href={`#${HOLIDAY_FORM_ID}`}>Plan my trip</SectionCta></div>
            </div>
          </section>
          <div id={HOLIDAY_FORM_ID} className="scroll-mt-24 rounded-3xl border border-line bg-white p-5 sm:p-7">
            <HolidayEnquiryForm tripHeading="Plan your trip" tripIntro={purpose.planning} />
          </div>
        </div>
      </div>
    </main>
  );
}
