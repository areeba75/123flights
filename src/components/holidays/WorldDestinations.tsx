import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CountryFlag } from "@/components/destinations/CountryCard";
import SectionHeading from "@/components/home/SectionHeading";
import { holidayPath, type Country } from "@/data/countries";
import { worldwideImage } from "@/data/home";
import { formatGBP } from "@/lib/format";
import { countriesByRegion, fromFare, getCountryFares } from "@/lib/destinations";
import { cn } from "@/lib/utils";

/**
 * Mosaic tile shapes by country slug (4 columns on desktop, 2 on phones, `grid-flow-dense`).
 * Africa (10): row1 NG NG GH KE · row2 NG NG ZA ZA · row3 ET UG TZ TZ · row4 ET ZW EG MA.
 * Worldwide (6): row1 AE AE PK IN · row2 AE AE PK US · row3 CA CA TH TH.
 * Unknown slugs (new countries) fall back to a single tile, so the grid never breaks.
 */
const shape: Record<string, "big" | "tall" | "wide"> = {
  nigeria: "big",
  "south-africa": "wide",
  ethiopia: "tall",
  tanzania: "wide",
  "united-arab-emirates": "big",
  pakistan: "tall",
  canada: "wide",
  thailand: "wide",
};
/** Per-photo focal points where the default centre crop hides the subject. */
const focus: Record<string, string> = { tanzania: "50% 30%" };
const shapeClass = { big: "col-span-2 row-span-2", tall: "row-span-2", wide: "lg:col-span-2" } as const;

function Tile({ country, from }: { country: Country; from?: number }) {
  const s = shape[country.slug];
  const big = s === "big";
  return (
    <li className={cn("relative", s && shapeClass[s])}>
      <Link
        href={holidayPath(country)}
        className="group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-navy p-4 text-white shadow-md shadow-navy/10 transition-shadow duration-300 hover:shadow-xl hover:shadow-navy/20 sm:p-5"
      >
        <Image
          src={country.image ?? worldwideImage}
          alt=""
          fill
          sizes={big ? "(min-width: 1280px) 32rem, (min-width: 1024px) 50vw, 100vw" : "(min-width: 1280px) 16rem, (min-width: 1024px) 25vw, 50vw"}
          style={focus[country.slug] ? { objectPosition: focus[country.slug] } : undefined}
          className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/35 to-transparent to-85%" />

        <span aria-hidden className="absolute left-4 top-4 sm:left-5 sm:top-5">
          <CountryFlag iso={country.iso} className="size-6 rounded-full shadow-md ring-2 ring-white/80" />
        </span>
        <span
          aria-hidden
          className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-white/90 text-navy transition-colors group-hover:bg-primary group-hover:text-white sm:right-5 sm:top-5"
        >
          <ArrowUpRight className="size-4" />
        </span>

        <h4 className={cn("font-display leading-tight", big ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl")}>{country.name}</h4>
        <p className={cn("mt-1 text-sm leading-5 text-white/85", !big && "line-clamp-2")}>{country.tagline}</p>
        {from != null && (
          <p className="mt-2 text-xs text-white/80">
            From <span className="font-display text-base tabular-nums text-white">{formatGBP(from)}*</span>
          </p>
        )}
        <span className="sr-only">: explore flights to {country.name}</span>
      </Link>
    </li>
  );
}

/**
 * "A world of places to explore" on /holidays (Holidays & Destinations; /destinations redirects here).
 * Africa first (our focus), then worldwide, as photo mosaics linking to each country page. Fares are the
 * existing indicative "from" fares (cheapest live economy fare to that country); none shown when there is none.
 */
export default async function WorldDestinations() {
  const byRegion = countriesByRegion();
  const groups = [
    { id: "africa", title: "Africa", note: "Our speciality", items: byRegion.filter((g) => g.region === "Africa").flatMap((g) => g.items) },
    { id: "worldwide", title: "Worldwide", note: "We quote every country", items: byRegion.filter((g) => g.region !== "Africa").flatMap((g) => g.items) },
  ].filter((g) => g.items.length > 0);
  const prices = new Map(
    await Promise.all(groups.flatMap((g) => g.items).map(async (c) => [c.slug, fromFare(await getCountryFares(c))?.priceGBP] as const)),
  );

  return (
    <section id="destinations" aria-labelledby="destinations-title" className="scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="destinations-title"
          eyebrow="Destinations"
          title="A world of places to explore."
          intro="Africa is our speciality, and we quote flights from the UK to every country. Pick a destination to see airports, tips and flight options."
        />
        <div className="grid gap-10 sm:gap-14">
          {groups.map((g) => (
            <div key={g.id} aria-labelledby={`dest-${g.id}`} role="group">
              <h3 id={`dest-${g.id}`} className="mb-4 flex items-baseline gap-3 font-display text-2xl text-navy sm:text-3xl">
                {g.title}
                <span className="font-sans text-sm font-medium text-muted">{g.note}</span>
              </h3>
              <ul className="grid auto-rows-[10rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 lg:auto-rows-[12rem] lg:grid-cols-4">
                {g.items.map((c) => (
                  <Tile key={c.slug} country={c} from={prices.get(c.slug)} />
                ))}
              </ul>
            </div>
          ))}
        </div>
        {[...prices.values()].some((p) => p != null) && (
          <p className="mt-6 text-xs text-muted">
            *Starting-from economy fares per person. Prices change daily; we confirm yours in a free quote.
          </p>
        )}
      </div>
    </section>
  );
}
