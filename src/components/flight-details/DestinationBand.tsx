import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { countryForAirport, countryPath } from "@/data/countries";
import { cn } from "@/lib/utils";
import OpenQuoteButton from "./OpenQuoteButton";

/**
 * "Discover <country>": wide destination photo linking to the country page (internal link for SEO)
 * and opening the request dialog. Renders nothing when the destination has no country page.
 */
export default function DestinationBand({ code, city, image, className }: { code: string; city: string; image: string; className?: string }) {
  const country = countryForAirport(code);
  if (!country) return null;
  return (
    <section
      aria-labelledby="discover-title"
      className={cn("relative isolate flex flex-col justify-end overflow-hidden rounded-3xl bg-navy px-6 py-10 text-white sm:px-8", className)}
    >
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 32rem, 100vw" className="-z-20 object-cover" />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/95 via-navy/60 to-navy/10" />
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-accent">
          <span aria-hidden className="h-0.5 w-6 rounded-full bg-accent" />
          Discover {country.name}
        </p>
        <h2 id="discover-title" className="mt-3 max-w-lg text-balance font-display text-3xl leading-tight sm:text-4xl">
          Planning your trip to {city}?
        </h2>
        <p className="mt-3 max-w-md text-base leading-7 text-white/85">
          See our {country.name} guide: airports, fares we&apos;ve checked and tips for your journey.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href={countryPath(country)}
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-navy transition-colors hover:bg-accent-soft"
          >
            Explore {country.name} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <OpenQuoteButton className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-sm font-bold transition-colors hover:border-white hover:bg-white/10">
            Get a flight quote
          </OpenQuoteButton>
        </div>
    </section>
  );
}
