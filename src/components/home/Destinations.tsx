import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { destinations } from "@/data/home";
import { routes } from "@/config/site";
import { countryForAirport, countryPath } from "@/data/countries";
import { cn } from "@/lib/utils";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import SectionHeading, { SectionCta } from "./SectionHeading";

function TileArrow() {
  return <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-navy transition-transform group-hover:translate-x-1"><ArrowRight aria-hidden size={21} /></span>;
}

export default function Destinations() {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-title"
      className="scroll-mt-20 bg-mist py-16 sm:py-24"
    >
      <div className="container-site">
        <SectionHeading
          id="destinations-title"
          eyebrow="Destinations"
          title="Where are you flying to?"
          intro="Explore popular destinations across Africa, Europe and beyond."
          action={<SectionCta href={routes.flights} variant="outline">View all flights</SectionCta>}
        />

        <StaggerList className="grid auto-rows-[10rem] gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[clamp(9rem,12vw,12rem)]">
          {destinations.map((d) => {
            const country = countryForAirport(d.code);
            const large = d.size === "large";
            return (
              <StaggerItem key={d.code} className={cn(
                large ? "max-sm:row-span-2 lg:col-span-5 lg:row-span-2" :
                d.size === "wide" ? "lg:col-span-7" : d.code === "ACC" ? "lg:col-span-3" : "lg:col-span-4",
              )}>
                <Link href={country ? countryPath(country) : `${routes.quote}?to=${d.code}`}
                  className="group relative isolate flex h-full items-end justify-between gap-2 overflow-hidden rounded-3xl bg-navy p-5 text-white">
                  {d.image && <Image src={d.image} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="-z-20 object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />}
                  <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/15 to-transparent" />
                  <h3 className={cn("font-display leading-none", large ? "text-5xl sm:text-6xl" : "text-3xl xl:text-4xl")}>
                    <span className="sr-only">{country ? "See flights to" : "Get a quote for flights to"} </span>{d.city}<span className="sr-only">, {d.country}</span>
                  </h3>
                  <TileArrow />
                </Link>
              </StaggerItem>
            );
          })}
          <StaggerItem className="sm:col-span-2 lg:col-span-4">
            <Link href="/holidays#destinations" className="group flex h-full items-center justify-between gap-2 rounded-3xl bg-lime p-6 text-navy">
              <h3 className="font-display text-4xl leading-none">Anywhere else?</h3>
              <TileArrow />
            </Link>
          </StaggerItem>
        </StaggerList>
      </div>
    </section>
  );
}
