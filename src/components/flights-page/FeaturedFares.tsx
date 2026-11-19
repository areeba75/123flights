import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { destinations } from "@/data/home";
import type { Offer } from "@/data/offers";
import { formatDate, formatGBP, stopsLabel, tripLabel } from "@/lib/format";
import { airportByCode } from "@/lib/search";

const FEATURED = ["LOS", "ACC", "NBO", "JNB"];

/**
 * Photo-led "Fares we've checked recently": the cheapest live economy fare to four African cities.
 * Price line always says indicative, per person and when checked (CLAUDE.md rule 1).
 */
export default function FeaturedFares({ offers }: { offers: Offer[] }) {
  const cards = FEATURED.map((code) => {
    const fare = offers.find((o) => o.to === code && o.cabin === "economy");
    const d = destinations.find((x) => x.code === code);
    return fare && d ? { fare, d } : null;
  }).filter(Boolean) as { fare: Offer; d: (typeof destinations)[number] }[];
  if (!cards.length) return null;

  return (
    <section aria-labelledby="featured-title" className="bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="featured-title"
          eyebrow="Latest flight deals"
          title="Fares we've checked recently"
          intro="Popular routes from the UK, with the lowest indicative fare our team has seen."
          action={<SectionCta href="#all-fares" variant="outline">View all flights</SectionCta>}
        />
        <StaggerList className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ fare, d }) => {
            const via = fare.via ? (airportByCode(fare.via)?.city ?? fare.via) : undefined;
            return (
              <StaggerItem key={d.code}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10">
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                    {d.image && (
                      <Image
                        src={d.image}
                        alt=""
                        fill
                        sizes="(min-width: 1280px) 16rem, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-navy backdrop-blur">
                      <Plane aria-hidden className="size-3.5 fill-primary text-primary" />
                      {stopsLabel(fare.stops)}
                    </span>
                    <p className="absolute bottom-3 left-4 text-white">
                      <span className="block font-display text-3xl leading-none">{d.city}</span>
                      <span className="text-sm text-white/85">{d.country}</span>
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="flex items-center gap-2 font-display text-lg text-navy">
                      {fare.from}
                      <span aria-hidden className="flex flex-1 items-center">
                        <span className="h-px flex-1 border-t border-dashed border-primary/40" />
                        <Plane className="mx-1 size-3.5 fill-primary text-primary" />
                        <span className="h-px flex-1 border-t border-dashed border-primary/40" />
                      </span>
                      {fare.to}
                    </p>
                    <p className="text-xs text-muted">
                      {fare.airline}
                      {via && ` · via ${via}`}
                    </p>
                    <div className="mt-4 flex items-end justify-between gap-3 border-t border-line pt-3">
                      <p className="text-xs leading-5 text-muted">
                        From
                        <span className="block font-display text-2xl tabular-nums leading-tight text-navy">{formatGBP(fare.priceGBP)}</span>
                        per person, {tripLabel[fare.trip].toLowerCase()} · {formatDate(fare.lastChecked)}
                      </p>
                      <Link
                        href={`/flights/${fare.id}`}
                        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-primary transition-colors after:absolute after:inset-0 after:rounded-3xl group-hover:bg-primary group-hover:text-white"
                      >
                        <ArrowRight aria-hidden className="size-5" />
                        <span className="sr-only">
                          View flight details: {d.city}, {fare.airline}, indicative {formatGBP(fare.priceGBP)} per person
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}
