import FlightHeroImage from "@/components/flights/FlightHeroImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { holidayPurposePath, holidayPurposes } from "@/data/holiday-purposes";
import SectionHeading from "./SectionHeading";

export default function TravelPurposes() {
  return (
    <section aria-labelledby="purposes-title" className="bg-mist py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading id="purposes-title" eyebrow="Your reason to travel" title="Whatever the trip, we’ll plan it with you" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {holidayPurposes.map((purpose) => (
            <li key={purpose.id} className="min-w-0">
              <Link
                href={holidayPurposePath(purpose.id)}
                className="group relative isolate flex w-full aspect-[4/3] min-h-64 flex-col justify-end overflow-hidden rounded-2xl bg-navy-deep text-white focus-visible:outline-offset-4"
              >
                <FlightHeroImage
                  src={purpose.image}
                  alt=""
                  loading="lazy"
                  fetchPriority="auto"
                  sizes="(min-width: 1280px) 25rem, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                  className="-z-20 object-cover object-[center_14%] transition-transform duration-500 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
                />
                <div className="bg-gradient-to-t from-navy-deep via-navy-deep/75 to-transparent pl-5 pr-16 pb-5 pt-20">
                  <h3 className="font-display text-2xl leading-tight sm:text-3xl">{purpose.title}</h3>
                  <p className="mt-2 text-sm leading-snug text-white/95">{purpose.intro}</p>
                  <span className="absolute bottom-5 right-4 grid size-10 place-items-center rounded-full bg-lime text-navy">
                    <span className="sr-only">Explore trip options</span><ArrowRight aria-hidden className="size-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
