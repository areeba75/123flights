import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { routes } from "@/config/site";
import type { Airport } from "@/data/airports";
import type { ExplorePlace, PhotoCredit } from "@/data/country-explore";
import type { Offer } from "@/data/offers";
import { dubaiAirportPhoto } from "@/data/destination-flight-presentation";
import { arrivals } from "@/data/route-content";
import { destinationCityPhoto, fromFare } from "@/lib/destinations";
import { formatGBP } from "@/lib/format";
import { offerPath } from "@/lib/offer-slug";
import { cn } from "@/lib/utils";
import PhotoCredits from "./PhotoCredits";

export default function DestinationAirports({
  countryName,
  airports,
  fares,
  feature,
}: {
  countryName: string;
  airports: Airport[];
  fares: Offer[];
  feature?: ExplorePlace;
}) {
  const single = airports.length === 1;
  const cards = airports.map((airport) => {
    const cityPhoto = destinationCityPhoto(airport.code);
    const localFeature = single && !cityPhoto ? feature : undefined;
    const photo: { src: string; alt?: string; credit?: PhotoCredit } | undefined =
      airport.code === "DXB" ? dubaiAirportPhoto : cityPhoto ?? localFeature?.photo;
    return {
      airport,
      photo,
      caption: localFeature?.name,
      fare: fromFare(fares.filter((offer) => offer.to === airport.code)),
    };
  });
  const credits = cards.flatMap(({ airport, photo, caption }) =>
    photo?.credit ? [{ name: caption ?? airport.city, credit: photo.credit }] : [],
  );

  return (
    <section id="airports" aria-labelledby="airports-title" className="container-site scroll-mt-24">
      <h2 data-country-reveal id="airports-title" className="mb-5 font-display text-2xl leading-tight tracking-tight text-navy sm:mb-6 sm:text-3xl">
        Arrival airports in {countryName}
      </h2>
      <ul className={cn("grid gap-4 sm:gap-5", !single && "md:grid-cols-2", cards.length > 2 && "lg:grid-cols-3")}>
        {cards.map(({ airport, photo, caption, fare }) => (
          <li key={airport.code} className={cn(
            "grid min-w-0 overflow-hidden rounded-xl border border-line bg-mist",
            single && photo && "md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]",
          )}>
            {photo && (
              <div className={cn("relative min-h-32 overflow-hidden bg-mist", single ? "aspect-video md:aspect-auto md:min-h-44" : "aspect-[16/7]")}>
                <Image
                  src={photo.src}
                  alt={photo.alt ?? ""}
                  fill
                  sizes="(min-width: 1280px) 36rem, (min-width: 768px) 54vw, 100vw"
                  className={cn("object-cover", airport.code === "BOM" && "object-right")}
                />
                {caption && <p className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] rounded-md bg-navy-deep/85 px-2 py-1 text-xs font-semibold text-white">{caption}</p>}
              </div>
            )}
            <div className="flex min-w-0 flex-col items-start justify-center p-4 sm:p-5">
              <span className="rounded-full bg-lime px-2.5 py-0.5 text-xs font-bold text-navy">UK <ArrowRight aria-hidden className="inline size-3" /> {airport.code}</span>
              <h3 className="mt-2 text-balance break-words font-display text-xl leading-tight tracking-tight text-navy sm:text-2xl">
                {airport.name === airport.city ? `${airport.city} Airport` : `${airport.name} Airport`}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{arrivals[airport.code]}</p>
              {fare && <p className="mt-2 text-sm text-muted">From {formatGBP(fare.priceGBP)} per person</p>}
              <Link href={fare ? offerPath(fare) : `${routes.quote}?to=${airport.code}`} className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary hover:underline">
                {fare ? "View fare" : "Get a quote"}
                <span className="sr-only"> for flights to {airport.city}</span>
                <ArrowRight aria-hidden className="size-4 shrink-0" />
              </Link>
            </div>
          </li>
        ))}
      </ul>
      {credits.length > 0 && <PhotoCredits items={credits} />}
    </section>
  );
}
