import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { routes } from "@/config/site";
import { airportByCode } from "@/lib/search";

/** Photos (public/images/destinations, Unsplash licence) for worldwide cities. */
const places = [
  { code: "DXB", image: "/images/destinations/dubai.jpg" },
  { code: "ISB", image: "/images/destinations/islamabad.jpg" },
  { code: "DEL", image: "/images/destinations/delhi.jpg" },
  { code: "JFK", image: "/images/destinations/new-york.jpg" },
  { code: "BKK", image: "/images/destinations/bangkok.jpg" },
  { code: "YYZ", image: "/images/destinations/toronto.jpg" },
];

/** "Beyond Africa": photo tiles linking to fares for each city. No "trending" claim. */
export default function ExploreDestinations() {
  return (
    <section aria-labelledby="explore-title" className="bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="explore-title"
          eyebrow="Explore more"
          title="Destinations beyond Africa"
          intro="We quote flights from the UK to every country. A few places travellers often ask us about:"
          action={<SectionCta href={routes.quote} variant="outline">Ask about another city</SectionCta>}
        />
        <StaggerList className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {places.map(({ code, image }) => {
            const a = airportByCode(code);
            return (
              <StaggerItem key={code} lift>
                <Link
                  href={`${routes.results}?to=${code}`}
                  className="group relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl bg-navy p-3 text-white sm:p-4 lg:aspect-[3/4]"
                >
                  <Image src={image} alt="" fill sizes="(min-width: 1280px) 11rem, (min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
                  <span className="flex items-end justify-between gap-2">
                    <span>
                      <span className="block font-display text-xl leading-none sm:text-2xl">{a?.city}</span>
                      <span className="mt-1 block text-sm text-white/85">{a?.country}</span>
                    </span>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/90 sm:size-9 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <ArrowRight aria-hidden className="size-4" />
                    </span>
                  </span>
                  <span className="sr-only">: see flights to {a?.city}</span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </div>
    </section>
  );
}
