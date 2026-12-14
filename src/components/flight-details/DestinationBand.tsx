import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { countryForAirport, countryPath } from "@/data/countries";
import type { PhotoCredit } from "@/data/country-explore";
import { cn } from "@/lib/utils";
import OpenQuoteButton from "./OpenQuoteButton";

/**
 * "Discover <country>": wide destination photo linking to the country page (internal link for SEO)
 * and opening the request dialog. Renders nothing when the destination has no country page.
 * `credit`: attribution for a CC BY / BY-SA city photo (the same photo is the page hero), shown small at the foot.
 */
export default function DestinationBand({
  code,
  city,
  image,
  credit,
  className,
}: {
  code: string;
  city: string;
  image: string;
  credit?: PhotoCredit;
  className?: string;
}) {
  const country = countryForAirport(code);
  if (!country) return null;
  return (
    <section
      aria-labelledby="discover-title"
      className={cn("relative isolate flex flex-col justify-end overflow-hidden rounded-3xl bg-navy px-6 py-10 text-white sm:px-8", className)}
    >
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 32rem, 100vw" className="-z-20 object-cover" />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/92 via-navy-deep/55 to-transparent" />
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-accent">
          <span aria-hidden className="h-0.5 w-6 rounded-full bg-green" />
          Discover {country.name}
        </p>
        <h2 id="discover-title" className="mt-3 max-w-lg text-balance font-display text-3xl leading-tight sm:text-4xl">
          Planning your trip to {city}?
        </h2>
        <p className="mt-3 max-w-md text-base leading-7 text-white/85">
          See our {country.name} guide: airports, starting-from fares and tips for your journey.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href={countryPath(country)}
            className="group inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-accent text-accent hover:bg-white/10 px-6 text-sm font-bold transition-colors"
          >
            Explore {country.name} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <OpenQuoteButton className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-primary-strong">
            Get a flight quote
          </OpenQuoteButton>
        </div>
        {credit && (
          <p className="mt-6 text-[0.6875rem] leading-4 text-white/65">
            Photo of {city}:{" "}
            <a href={credit.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
              {credit.author}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {" "}(
            {credit.licenceUrl ? (
              <a href={credit.licenceUrl} target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2 hover:text-white">
                {credit.licence}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              credit.licence
            )}
            ), via Wikimedia Commons. Cropped and resized.
          </p>
        )}
    </section>
  );
}
