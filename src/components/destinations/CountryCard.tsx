import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import * as Flags from "country-flag-icons/react/1x1";
import { countryAirports, countryPath, holidayPath, type Country } from "@/data/countries";
import { worldwideImage } from "@/data/home";
import { formatGBP } from "@/lib/format";

export function CountryFlag({ iso, className }: { iso: string; className?: string }) {
  const Flag = (Flags as Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>>)[iso];
  return Flag ? <Flag aria-hidden className={className} /> : null;
}

/**
 * Photo card linking to a country page. The country name is an H3 (docs/SEO.md: destinations are
 * listed as headings). `fromPrice` is an indicative economy fare per person, explained by a footnote
 * on the page that uses the card.
 */
export default function CountryCard({
  country,
  fromPrice,
  holiday = false,
}: {
  country: Country;
  fromPrice?: number;
  /** Holiday journey: links to /holidays/<slug>, no fares or airport codes. */
  holiday?: boolean;
}) {
  const cities = countryAirports(country).map((a) => a.city);
  return (
    <Link
      href={holiday ? holidayPath(country) : countryPath(country)}
      className="group relative isolate flex min-h-60 flex-col justify-end overflow-hidden rounded-3xl bg-navy p-5 text-white shadow-lg shadow-navy/10"
    >
      <Image
        src={country.image ?? worldwideImage}
        alt=""
        fill
        sizes="(min-width: 1280px) 20rem, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/40 to-transparent" />

      <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-navy-deep/75 px-3 py-1 text-xs font-bold tracking-wider backdrop-blur-md">
        <CountryFlag iso={country.iso} className="size-4 rounded-full ring-1 ring-white/70" />
        {holiday ? "Holidays" : country.airports.join(" · ")}
      </span>

      <h3 className="font-display text-2xl leading-tight">{country.name}</h3>
      <span className="mt-1 text-sm text-white/85">{cities.join(", ")}</span>
      <span className="mt-4 flex items-center justify-between gap-3">
        <span className="text-sm">
          {holiday ? (
            <span className="text-white/80">Holiday ideas</span>
          ) : fromPrice != null ? (
            <>
              <span className="text-white/80">from </span>
              <span className="font-display text-lg tabular-nums">{formatGBP(fromPrice)}*</span>
            </>
          ) : (
            <span className="text-white/80">Fares on request</span>
          )}
        </span>
        <span className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-bold text-navy shadow-md transition-colors group-hover:bg-accent-soft">
          Explore<span className="sr-only">{holiday ? ` ${country.name} holidays` : ` flights to ${country.name}`}</span>
          <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </span>
    </Link>
  );
}
