import PageHeading from "@/components/layout/PageHeading";
import Link from "next/link";
import { CalendarDays, ChevronRight, Phone, Plane, type LucideIcon } from "lucide-react";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import FlightHeroImage from "@/components/flights/FlightHeroImage";
import { siteConfig } from "@/config/site";
import type { EnquiryInput } from "@/lib/enquiry";

/**
 * Hero of the seasonal flight pages, built like the homepage hero: full-bleed photo, static H1 with the lime
 * italic highlight, a short intro, a lime CTA (scrolls to the form) and the flight enquiry card overlapping the
 * photo's bottom edge. One photo, no slider. The H1 is plain text on first paint (it is the LCP with the photo).
 */
export default function SeasonHero({
  title,
  highlight,
  months,
  pillIcon: PillIcon = CalendarDays,
  intro,
  image,
  imageAlt,
  crumbs,
  defaultValues,
}: {
  /** First part of the H1 (the season), e.g. "Christmas & New Year". */
  title: string;
  /** Lime italic second part, e.g. "flights from the UK". */
  highlight: string;
  /** Text of the small pill above the H1 (months for seasons, "Travel purpose" for purposes). */
  months: string;
  pillIcon?: LucideIcon;
  intro: string;
  image: string;
  imageAlt: string;
  crumbs: { label: string; href?: string }[];
  defaultValues?: Partial<EnquiryInput>;
}) {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <section aria-labelledby="page-title" className="relative bg-white">
      <div className="relative isolate overflow-hidden bg-navy pb-14 text-white sm:pb-20 lg:pb-[7.75rem]">
        <div className="absolute inset-0 -z-20">
          <FlightHeroImage src={image} alt={imageAlt} className="object-cover" />
        </div>
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/55 via-navy/20 to-transparent sm:bg-gradient-to-r sm:from-navy/65 sm:via-navy/20 sm:to-transparent" />
        <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent via-white/35 to-white sm:h-44" />

        <div className="container-site relative pt-4 sm:pt-6">
          <nav aria-label="Breadcrumb" className="sm:px-10 lg:px-12">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-white/80">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                  {c.href ? (
                    <Link href={c.href} className="inline-flex min-h-11 items-center hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-3 max-w-3xl sm:px-10 lg:px-12">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-navy-deep/70 px-4 py-1.5 text-sm font-semibold shadow-sm backdrop-blur-md sm:text-base">
              <Plane aria-hidden className="size-4 fill-white" />
              <PillIcon aria-hidden className="size-4" />
              {months}
            </p>
            <PageHeading
              id="page-title"
              className="mt-4 font-sans text-4xl font-extrabold leading-[1.05] tracking-tight [text-shadow:0_2px_18px_rgba(0,0,0,0.35)] sm:text-6xl lg:text-7xl"
            >
              {title}{" "}
              <span className="relative block w-fit italic text-lime">
                {highlight}
                <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-2 left-1 h-2.5 w-[95%] text-lime sm:-bottom-3 sm:h-3">
                  <path d="M2 9 C 60 2, 140 1, 198 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                </svg>
              </span>
            </PageHeading>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.45)] sm:text-lg">{intro}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#enquiry"
                className="inline-flex min-h-13 items-center gap-2 rounded-full bg-lime px-7 text-base font-bold text-navy shadow-lg shadow-black/20 hover:brightness-105"
              >
                Get a flight quote
              </a>
              <a
                href={`tel:${phoneIntl}`}
                className="inline-flex min-h-13 items-center gap-2.5 rounded-full border-2 border-white/60 bg-navy/30 px-6 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                <Phone aria-hidden className="size-4 text-accent" /> {phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div id="enquiry" className="container-site relative z-10 -mt-8 scroll-mt-24 sm:-mt-16 lg:-mt-28">
        <EnquiryForm tone="light" hero defaultValues={defaultValues} />
      </div>
    </section>
  );
}
