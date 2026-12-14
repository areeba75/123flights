import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Country } from "@/data/countries";
import { worldwideImage } from "@/data/home";

/**
 * Closing CTA for a country page: the country's own hero photo, a short line and one clear action
 * (plus the phone number). Calm, not salesy; replaces the generic "Need a hand" block on these pages.
 */
export default function CountryCta({
  country,
  placeName,
  quoteHref,
  holiday = false,
}: {
  country: Country;
  placeName: string;
  quoteHref: string;
  /** Holiday journey wording ("Plan my holiday"); the flight pages keep the flight quote. */
  holiday?: boolean;
}) {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <section data-hide-sticky-cta aria-labelledby="country-cta-title" className="bg-white px-4 pb-16 sm:pb-24">
      <div className="relative isolate mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] text-white sm:rounded-[2.5rem]">
        <Image src={country.image ?? worldwideImage} alt="" fill sizes="(min-width: 1280px) 64rem, 100vw" className="-z-20 object-cover" />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/88 via-navy-deep/68 to-navy-deep/32 sm:bg-gradient-to-r sm:from-navy-deep/90 sm:via-navy-deep/65 sm:to-transparent" />
        <div className="container-site py-20 sm:py-28">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Plan your trip</p>
          <h2 id="country-cta-title" className="mt-3 max-w-xl text-balance font-display text-4xl leading-tight [text-shadow:0_2px_18px_rgba(0,0,0,0.35)] sm:text-5xl">
            {holiday ? `Start planning your holiday in ${placeName}` : `Start planning your trip to ${placeName}`}
          </h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-white/90">
            {holiday
              ? "Tell us your dates and the holiday you have in mind, and a UK travel specialist will send ideas and prices. Free and no obligation."
              : "Tell us your dates and a UK travel agent will compare routes and fares for you. Free and no obligation."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={quoteHref} className="group inline-flex min-h-13 items-center gap-2.5 rounded-full bg-primary px-7 text-base font-bold text-white hover:bg-primary-strong">
              {holiday ? "Plan my holiday" : "Get a flight quote"}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </Link>
            <a href={`tel:${phoneIntl}`} className="inline-flex min-h-13 items-center gap-2.5 rounded-full border-2 border-white/60 bg-navy/30 px-6 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/10">
              <Phone aria-hidden className="size-4 text-accent" /> {phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
