import Image from "next/image";
import { MapPin } from "lucide-react";
import PhotoCredits from "@/components/destinations/PhotoCredits";
import SectionHeading from "@/components/home/SectionHeading";
import HolidaySectionBackdrop, { holidayPhotoSectionClass } from "@/components/holidays/HolidaySectionBackdrop";
import type { CountryExplore as ExploreData, ExplorePlace } from "@/data/country-explore";
import { cn } from "@/lib/utils";

/*
 * Mosaic slots (lg): the first place is the large feature, the second spans the top-right,
 * the rest fill the bottom row. Works for 3 or 4 places.
 */
const slot = (i: number, count: number) =>
  cn(
    i === 0 && "sm:col-span-2 sm:aspect-[16/10] lg:row-span-2 lg:aspect-auto",
    i === 1 && "lg:col-span-2",
    i === 2 && count === 3 && "lg:col-span-2",
  );

function PlaceCard({ place, index, count }: { place: ExplorePlace; index: number; count: number }) {
  const feature = index === 0;
  return (
    <li
      className={cn(
        "group relative isolate flex aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden rounded-3xl bg-navy shadow-lg shadow-navy/10 sm:aspect-[4/3] sm:w-auto lg:aspect-auto",
        slot(index, count),
      )}
    >
      <Image
        src={place.photo.src}
        alt={place.photo.alt}
        fill
        // Desktop widths follow slot(): two-column tiles ~32rem, single-column tiles ~16rem (was 34rem for all).
        sizes={
          feature
            ? "(min-width: 1024px) 34rem, (min-width: 640px) 90vw, 78vw"
            : `(min-width: 1024px) ${index === 1 || (index === 2 && count === 3) ? "34rem" : "17rem"}, (min-width: 640px) 45vw, 78vw`
        }
        className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
      />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/35 to-transparent to-85%" />
      <div className="mt-auto p-5 text-white sm:p-6">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
          <MapPin aria-hidden className="size-3.5" />
          {place.area}
        </p>
        <h3 className={cn("mt-3 font-display leading-tight", feature ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl")}>{place.name}</h3>
        <p className={cn("mt-1.5 text-sm leading-6 text-white/85", feature && "sm:max-w-md sm:text-base sm:leading-7")}>{place.blurb}</p>
      </div>
    </li>
  );
}

/**
 * "Explore {Country}": 3–4 photographic place cards in a mosaic (swipeable row on phones), tinted with
 * the country's mood. Places are inspiration only: no routes, prices or availability are implied.
 * Photo credits (required by CC BY / BY-SA) sit in one small line under the grid.
 */
export default function CountryExplore({ country, data }: { country: string; data: ExploreData }) {
  const { places } = data;
  const backdrop = places.at(-1)?.photo.src;
  return (
    <section
      id="explore"
      aria-labelledby="explore-title"
      data-mood={data.mood}
      className={cn("scroll-mt-20", backdrop ? holidayPhotoSectionClass : "bg-mist py-14 lg:py-20")}
    >
      {backdrop && <HolidaySectionBackdrop src={backdrop} />}
      <div className="container-site">
        <SectionHeading
          id="explore-title"
          eyebrow="Top places to explore"
          title={data.title}
          intro={data.intro}
          className="lg:max-w-[52%]"
        />

        <ul
          aria-label={`Places to see in ${country}`}
          tabIndex={0}
          className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 outline-offset-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:auto-rows-[16rem] lg:grid-cols-4"
        >
          {places.map((p, i) => (
            <PlaceCard key={p.name} place={p} index={i} count={places.length} />
          ))}
        </ul>

        <PhotoCredits items={places.map((p) => ({ name: p.name, credit: p.photo.credit }))} />
      </div>
    </section>
  );
}
