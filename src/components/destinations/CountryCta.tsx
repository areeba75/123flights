import Image from "next/image";
import { HolidayActions } from "./CountryHero";
import type { Country } from "@/data/countries";
import { worldwideImage } from "@/data/home";

/**
 * Closing CTA for a country page: the country's own hero photo, a short line and one clear action
 * (plus the phone number). Calm, not salesy; replaces the generic "Need a hand" block on these pages.
 */
export default function CountryCta({
  country,
  placeName,
}: {
  country: Country;
  placeName: string;
}) {
  return (
    <section data-hide-sticky-cta aria-labelledby="country-cta-title" className="bg-white px-4 pb-16 sm:pb-24">
      <div className="relative isolate mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] text-white sm:rounded-[2.5rem]">
        <Image src={country.image ?? worldwideImage} alt="" fill sizes="(min-width: 1280px) 64rem, 100vw" className="-z-20 object-cover" />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/88 via-navy-deep/68 to-navy-deep/32 sm:bg-gradient-to-r sm:from-navy-deep/90 sm:via-navy-deep/65 sm:to-transparent" />
        <div className="container-site py-20 sm:py-28">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Plan your trip</p>
          <h2 id="country-cta-title" className="mt-3 max-w-xl text-balance font-display text-4xl leading-tight [text-shadow:0_2px_18px_rgba(0,0,0,0.35)] sm:text-5xl">
            Start planning your holiday in {placeName}
          </h2>
          <p className="my-5 max-w-lg text-base leading-7 text-white/90">
            Tell us your dates and the holiday you have in mind. A UK travel specialist will send ideas and prices for your trip.
          </p>
          <HolidayActions />
        </div>
      </div>
    </section>
  );
}
