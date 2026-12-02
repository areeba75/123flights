"use client";

import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import { holidayDestinations, type HolidayDestination } from "@/data/holidays";
import { planHoliday } from "@/lib/holiday-prefill";
import { cn } from "@/lib/utils";

/**
 * Tile shapes for the editorial grid, in order (6 escapes). Desktop: a 4-column mosaic
 * (row1 MV MV DXB TR · row2 MV MV MA TR · row3 TH TH CB CB). Mobile: 2 columns with full-width rows.
 */
const shapes = [
  "col-span-2 row-span-2", // big
  "",
  "lg:row-span-2", // tall
  "col-span-2 lg:col-span-1",
  "col-span-2", // wide
  "col-span-2", // wide
];

/**
 * "Explore holiday destinations": mixed-size photo gallery. Each tile is a button that fills the
 * holiday form's destination (keeping everything else the customer typed) and scrolls to the form.
 * No prices, packages or availability; no links to pages that don't exist.
 */
export default function HolidayDestinations({
  destinations = holidayDestinations,
  eyebrow = "Popular escapes",
  title = "Beaches, resorts and culture worth the trip.",
  intro = "Escapes our travellers love. Tap one to start planning it, or tell us anywhere else in the form.",
}: {
  destinations?: HolidayDestination[];
  eyebrow?: string;
  title?: string;
  intro?: string;
}) {
  return (
    <section aria-labelledby="holiday-destinations-title" className="bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading id="holiday-destinations-title" eyebrow={eyebrow} title={title} intro={intro} />
        <ul className="grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 lg:auto-rows-[12.5rem] lg:grid-cols-4">
          {destinations.map((d, i) => {
            const big = i === 0;
            return (
              <li key={d.name} className={cn(shapes[i] ?? "")}>
                <button
                  type="button"
                  onClick={() => planHoliday({ destination: d.name })}
                  className="group relative isolate flex size-full flex-col justify-end overflow-hidden rounded-3xl bg-navy p-4 text-left text-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-navy/20 sm:p-5"
                >
                  <Image
                    src={d.image}
                    alt={d.alt}
                    fill
                    sizes={big ? "(min-width: 1024px) 32rem, 100vw" : "(min-width: 1024px) 16rem, 50vw"}
                    className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent transition-opacity duration-300 group-hover:from-navy/90"
                  />
                  <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-navy backdrop-blur">
                    <MapPin aria-hidden className="size-3.5 text-primary" /> {d.name}
                  </span>
                  <span className={cn("mt-2 block max-w-sm text-sm leading-5 text-white/90", !big && "hidden sm:block")}>{d.line}</span>
                  <span className="mt-3 inline-flex items-center gap-1.5 self-start rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-primary/30 transition-transform duration-300 group-hover:translate-x-0.5 lg:translate-y-1 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
                    Plan this trip <ArrowRight aria-hidden className="size-3.5" />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
