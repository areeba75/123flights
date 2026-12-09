import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { routes } from "@/config/site";
import type { Airport } from "@/data/airports";
import type { Offer } from "@/data/offers";
import { destinationCityPhoto, fromFare } from "@/lib/destinations";
import { formatGBP } from "@/lib/format";
import { offerPath } from "@/lib/offer-slug";
import { cn } from "@/lib/utils";
import PhotoCredits from "./PhotoCredits";

export default function DestinationAirports({
  countryName,
  airports,
  fares,
}: {
  countryName: string;
  airports: Airport[];
  fares: Offer[];
}) {
  const cards = airports.map((airport) => ({
    airport,
    photo: destinationCityPhoto(airport.code),
    fare: fromFare(fares.filter((offer) => offer.to === airport.code)),
  }));
  const credits = cards.flatMap(({ airport, photo }) =>
    photo?.credit ? [{ name: airport.city, credit: photo.credit }] : [],
  );

  return (
    <section id="airports" aria-labelledby="airports-title" className="scroll-mt-20 bg-white py-6 sm:py-8">
      <div className="container-site">
        <p className="mb-1 text-sm text-muted">Choose your arrival airport.</p>
        <h2 id="airports-title" className="mb-4 text-balance font-display text-2xl leading-tight tracking-tight text-navy sm:text-3xl">
          Where you can fly in {countryName}
        </h2>
        <ul className={cn(
          "grid gap-3",
          cards.length === 1 ? "max-w-md" : "md:grid-cols-2",
          cards.length > 2 && "lg:grid-cols-3",
        )}>
          {cards.map(({ airport, photo, fare }, index) => (
            <li key={airport.code} className="min-w-0">
              <Link
                href={fare ? offerPath(fare) : `${routes.quote}?to=${airport.code}`}
                className="group flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-white p-3 transition-colors hover:border-primary focus-visible:border-primary sm:gap-4 sm:px-4"
              >
                <div className="flex min-w-0 flex-1 flex-col items-start">
                  <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold text-navy", index % 2 ? "bg-accent-soft" : "bg-warm-strong/50")}>
                    UK <ArrowRight aria-hidden className="size-3.5" /> {airport.code}
                  </span>
                  <h3 className="mt-1.5 wrap-anywhere font-display text-xl leading-tight tracking-tight text-navy sm:text-2xl">
                    {airport.city}
                  </h3>
                  <p className="mt-0.5 wrap-anywhere text-sm leading-snug text-muted">{airport.name} Airport</p>
                  {fare && <p className="mt-2 text-sm text-muted">From {formatGBP(fare.priceGBP)} per person</p>}
                  <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-primary group-hover:underline">
                    {fare ? "View fare" : "Get a quote"}
                    <span className="sr-only"> for flights to {airport.city}</span>
                    <ArrowRight aria-hidden className="size-4 shrink-0" />
                  </span>
                </div>
                {photo && (
                  <div className={cn("relative h-20 w-16 shrink-0 rounded-t-full rounded-b-md sm:h-24 sm:w-20", index % 2 ? "bg-accent-soft" : "bg-warm-strong/50")}>
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 5rem, 4rem"
                      className={cn("rounded-t-full rounded-b-md object-cover", airport.code === "BOM" && "object-right")}
                    />
                    <span aria-hidden className={cn("absolute inset-y-1 -right-1 w-1 rounded-r-full", index % 2 ? "bg-accent-soft" : "bg-warm-strong/50")} />
                  </div>
                )}
              </Link>
            </li>
          ))}
        </ul>
        {credits.length > 0 && <PhotoCredits items={credits} />}
      </div>
    </section>
  );
}
