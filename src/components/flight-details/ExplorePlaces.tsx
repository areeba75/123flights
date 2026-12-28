import Image from "next/image";
import { exploreFor } from "@/data/country-explore";

export default function ExplorePlaces({ slug, displayName }: { slug: string; displayName: string }) {
  const places = exploreFor(slug)?.places ?? [];
  if (!places.length) return null;
  const featuredPlaces = slug === "ghana" && places.length >= 3 ? [places[0], places[2], places[1]] : places.slice(0, 3);
  return (
    <section id="explore" aria-labelledby="explore-title" className="container-site scroll-mt-24">
      <h2 data-country-reveal id="explore-title" className="mb-5 font-display text-3xl text-navy sm:mb-6 sm:text-4xl">Explore {displayName}</h2>
      <ul className={`grid gap-4 sm:gap-5 ${featuredPlaces.length > 1 ? "sm:grid-cols-[1.1fr_1fr]" : ""} ${featuredPlaces.length === 3 ? "sm:grid-rows-2" : ""}`}>
        {featuredPlaces.map(({ name, blurb, photo, photoPosition }, index) => (
          <li data-country-reveal key={name} className={`relative isolate flex min-h-52 items-end overflow-hidden rounded-xl bg-navy-deep ${index === 0 && featuredPlaces.length === 3 ? "sm:row-span-2" : ""}`}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1280px) 35rem, (min-width: 640px) 50vw, 100vw" className="object-cover" style={{ objectPosition: photoPosition }} />
            <div className="relative w-full bg-gradient-to-t from-navy-deep/95 via-navy-deep/80 via-65% to-transparent px-4 pb-3 pt-10 text-white">
              <h3 className="font-display text-2xl leading-tight">{name}</h3>
              <p className="mt-0.5 text-sm leading-snug">{blurb}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
