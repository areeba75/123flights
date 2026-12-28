import Image from "next/image";
import SelectRoute from "@/components/flight-details/SelectRoute";
import { ArrowRight } from "lucide-react";

import { airportLabel, type Airport } from "@/data/airports";
import type { Offer } from "@/data/offers";
import { dubaiAirportPhoto, jfkAirportPhoto } from "@/data/destination-flight-presentation";
import { arrivals } from "@/data/route-content";
import { fromFare } from "@/lib/destinations";
import { formatGBP } from "@/lib/format";

import { cn } from "@/lib/utils";

const terminalPhotos: Partial<Record<string, { src: string; alt: string; caption: string }>> = {
  DXB: { ...dubaiAirportPhoto, caption: "Dubai International Airport Terminal 3" },
  JFK: { ...jfkAirportPhoto, caption: "JFK Airport Terminal 4" },
};

export default function DestinationAirports({
  countryName,
  airports,
  fares,
}: {
  countryName: string;
  airports: Airport[];
  fares: Offer[];
}) {
  const single = airports.length === 1;
  const cards = airports.map((airport, index) => {
    const photo = terminalPhotos[airport.code] ?? (index === 1 ? {
      src: "/images/flights/family-gate.jpg",
      alt: "Travellers watching an aircraft from an airport gate",
      caption: "",
    } : index === 2 ? {
      src: "/images/flights/window-sunset.jpg",
      alt: "View from a passenger aircraft at sunset",
      caption: "",
    } : {
      src: "/images/airline-deals/hero-gate.jpg",
      alt: "Passenger jet at an airport gate with the control tower behind",
      caption: "",
    });
    return {
      airport,
      photo,
      fare: fromFare(fares.filter((offer) => offer.to === airport.code)),
    };
  });

  return (
    <section id="airports" aria-labelledby="airports-title" className="container-site scroll-mt-24">
      <h2 data-country-reveal id="airports-title" className="mb-5 font-display text-2xl leading-tight tracking-tight text-navy sm:mb-6 sm:text-3xl">
        Arrival airports in {countryName}
      </h2>
      <ul className={cn("grid gap-4 sm:gap-5", !single && "md:grid-cols-2", cards.length > 2 && "lg:grid-cols-3")}>
        {cards.map(({ airport, photo, fare }) => (
          <li key={airport.code} className={cn(
            "grid min-w-0 overflow-hidden rounded-xl border border-line bg-mist",
            single && "md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]",
          )}>
            <figure className={cn("relative min-h-32 overflow-hidden bg-mist", single ? "aspect-video md:aspect-auto md:min-h-44" : "aspect-[16/7]")}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1280px) 36rem, (min-width: 768px) 54vw, 100vw"
                className="object-cover"
              />
              {photo.caption && <figcaption className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] rounded-md bg-navy-deep/85 px-2 py-1 text-xs font-semibold text-white">{photo.caption}</figcaption>}
            </figure>
            <div className="flex min-w-0 flex-col items-start justify-center p-4 sm:p-5">
              <span className="rounded-full bg-lime px-2.5 py-0.5 text-xs font-bold text-navy">UK <ArrowRight aria-hidden className="inline size-3" /> {airport.code}</span>
              <h3 className="mt-2 text-balance break-words font-display text-xl leading-tight tracking-tight text-navy sm:text-2xl">
                {airport.name === airport.city ? `${airport.city} Airport` : `${airport.name} Airport`}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{arrivals[airport.code]}</p>
              {fare && <p className="mt-2 text-sm text-muted">From {formatGBP(fare.priceGBP)} per person</p>}
              <SelectRoute prefill={{ to: airportLabel(airport) }} className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary hover:underline">
                Choose this airport
                <span className="sr-only"> for flights to {airport.city}</span>
                <ArrowRight aria-hidden className="size-4 shrink-0" />
              </SelectRoute>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
