import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronRight } from "lucide-react";
import CallNowButton from "@/components/africa/CallNowButton";
import FlightHeroImage from "@/components/flights/FlightHeroImage";
import HolidayEnquiryForm from "@/components/holidays/HolidayEnquiryForm";
import PageHeading from "@/components/layout/PageHeading";
import { HOLIDAY_FORM_ID } from "@/lib/holiday-prefill";

export function HolidayActions({ label = "Plan my holiday" }: { label?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link href={`#${HOLIDAY_FORM_ID}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-lime px-4 font-bold text-navy hover:bg-white">
        {label} <ArrowRight aria-hidden className="size-4" />
      </Link>
      <CallNowButton label="Call now" className="isolate rounded-xl border border-white/60 bg-primary-strong px-4 shadow-none hover:bg-navy [&_.call-ping]:rounded-xl" />
    </div>
  );
}

/** The country and travel guides use the same two-step holiday enquiry. */
export default function CountryHero({
  title, intro, image, alt = "", destination, planning,
}: {
  title: string;
  intro: string;
  image: string;
  alt?: string;
  destination?: string;
  planning?: string;
}) {
  return (
    <section data-country-hero aria-labelledby="country-hero-title" className="relative isolate overflow-hidden bg-navy text-white">
      <FlightHeroImage src={image} alt={alt} sizes="100vw" className="-z-20 object-cover" />
      <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-navy-deep/85 to-navy-deep/35 lg:bg-linear-to-r lg:from-navy-deep/90 lg:via-navy-deep/60 lg:to-navy-deep/10" />
      <div className="container-site grid items-center gap-7 py-6 sm:py-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm font-medium">
            <Link href="/" className="hover:underline">Home</Link>
            <ChevronRight aria-hidden className="size-4" />
            <Link href="/holidays" className="hover:underline">Holidays &amp; Destinations</Link>
            <ChevronRight aria-hidden className="size-4" />
            <span aria-current="page">{title}</span>
          </nav>
          <PageHeading id="country-hero-title" className="text-balance font-display text-4xl leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">
            {title}
          </PageHeading>
          <p className="my-5 max-w-xl text-base leading-relaxed sm:text-lg">{intro}</p>
          <HolidayActions label={destination ? "Plan my holiday" : "Plan my trip"} />
          <a href={destination ? "#explore" : "#ideas"} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">
            {destination ? "Explore places" : "Explore trip ideas"} <ArrowDown aria-hidden className="size-4" />
          </a>
        </div>
        <div id={HOLIDAY_FORM_ID} tabIndex={-1} className="min-w-0 scroll-mt-24 rounded-2xl bg-white p-4 text-navy shadow-2xl sm:p-6">
          <HolidayEnquiryForm
            defaultDestination={destination}
            headingId="holiday-form-title"
            tripHeading={destination ? `Plan your ${destination} holiday` : "Plan your trip"}
            tripIntro={planning}
          />
        </div>
      </div>
    </section>
  );
}
