import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Plane } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import { airlineDealPath, airlineDeals, type AirlineDeal } from "@/data/airline-deals";
import { cn } from "@/lib/utils";

/**
 * "Airlines we cover": one photo card per airline detail page (/airline-deals/[airline]), shown on the
 * Airline deals page (/flight-deals). A single airline gets a full-width horizontal card; more airlines
 * fall into a two-column grid. No fares or "partner" wording here.
 */
export default function AirlineDealsList({ airlines = airlineDeals }: { airlines?: AirlineDeal[] }) {
  if (!airlines.length) return null;
  const single = airlines.length === 1;
  return (
    <section aria-labelledby="airlines-we-cover-title" className="bg-white pt-14 sm:pt-16">
      <div className="container-site">
        <SectionHeading
          id="airlines-we-cover-title"
          eyebrow="Airline guides"
          title="Airlines we cover"
          intro="Explore an airline's routes from the UK, then ask our travel agents for a quote."
        />
        <ul className={cn("grid gap-5", !single && "lg:grid-cols-2")}>
          {airlines.map((a) => (
            <li key={a.slug}>
              <Link
                href={airlineDealPath(a)}
                className={cn(
                  "group grid overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-line transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-navy/10 motion-reduce:transition-none",
                  single && "md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]",
                )}
              >
                <span className={cn("relative block aspect-[16/9] overflow-hidden bg-accent-soft", single && "md:aspect-auto md:min-h-64")}>
                  <Image
                    src={a.hero.image.src}
                    alt={a.hero.image.alt}
                    fill
                    sizes={single ? "(min-width: 768px) 34rem, 100vw" : "(min-width: 1024px) 30rem, 100vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-navy shadow-md">
                    <MapPin aria-hidden className="size-3.5 text-primary" /> Via {a.hub.city} ({a.hub.code})
                  </span>
                </span>
                <span className="flex flex-col justify-center gap-3 p-6 sm:p-8">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                    <Plane aria-hidden className="size-3.5 fill-primary" /> Airline guide
                  </span>
                  <span className="font-display text-2xl leading-tight text-navy sm:text-3xl">{a.name}</span>
                  <span className="text-base leading-7 text-muted">{a.card.line}</span>
                  <span aria-hidden className="mt-1 flex items-center gap-2 text-sm font-semibold text-navy">
                    UK <span className="h-0 w-6 border-t-2 border-dashed border-primary/40" />
                    <Plane className="size-3.5 fill-primary text-primary" />
                    <span className="h-0 w-6 border-t-2 border-dashed border-primary/40" /> {a.hub.code}
                    <span className="h-0 w-6 border-t-2 border-dashed border-primary/40" /> Africa
                  </span>
                  <span className="mt-2 inline-flex items-center gap-2 self-start rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/25 transition-colors group-hover:bg-primary-strong">
                    Explore {a.name} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
