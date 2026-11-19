import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, MapPin, Plane } from "lucide-react";
import { GH, KE, NG, ZA } from "country-flag-icons/react/1x1";
import { destinations, worldwideImage, type Destination } from "@/data/home";
import { routes } from "@/config/site";
import { cn } from "@/lib/utils";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { FlightPath, Swoosh } from "./decor";

const flags = { NG, GH, KE, ZA } as const;

const sizeClass = {
  large: "sm:col-span-2 lg:row-span-2 min-h-80 lg:min-h-0",
  wide: "sm:col-span-2 min-h-52",
  small: "min-h-52",
} as const;

const sizesAttr = {
  large: "(min-width: 1280px) 32rem, (min-width: 640px) 50vw, 100vw",
  wide: "(min-width: 1280px) 32rem, (min-width: 640px) 100vw, 100vw",
  small: "(min-width: 1280px) 16rem, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
} as const;

/** White pill shown at the bottom of each tile (the whole tile is the link). */
function Pill({ children, large }: { children: React.ReactNode; large?: boolean }) {
  return (
    <span
      className={cn(
        "mt-3 inline-flex items-center gap-1.5 self-start rounded-full bg-white font-bold text-navy shadow-md transition-colors group-hover:bg-accent-soft",
        large ? "min-h-11 px-5 text-sm" : "min-h-9 px-4 text-xs",
      )}
    >
      {children}
      <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
    </span>
  );
}

function DestinationTile({ d }: { d: Destination }) {
  const Flag = flags[d.countryCode];
  const large = d.size === "large";
  return (
    <Link
      href={`${routes.results}?to=${d.code}`}
      className={cn(
        "group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-navy text-white shadow-lg shadow-navy/10",
        large ? "p-6 sm:p-7" : "p-5",
      )}
    >
      {d.image && (
        <Image
          src={d.image}
          alt=""
          fill
          sizes={sizesAttr[d.size]}
          className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}
      {/* Darken the left/bottom for legible text, keep the photo bright on the right. */}
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/75 via-navy/35 to-navy/5" />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/60 via-transparent to-navy/20" />

      <span className="flex items-start justify-between gap-3">
        <span className={cn("inline-flex items-center gap-2 font-medium", large ? "text-sm" : "text-xs")}>
          <Flag aria-hidden className={cn("rounded-full ring-2 ring-white/80", large ? "size-6" : "size-5")} />
          {d.country}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-navy/45 px-3 py-1 text-xs font-bold tracking-wider backdrop-blur-md">
          <Plane aria-hidden className="size-3.5 fill-white" />
          {d.code}
        </span>
      </span>

      <span className="flex flex-col">
        <h3 className={cn("font-display leading-none", large ? "text-5xl sm:text-6xl" : d.size === "wide" ? "text-4xl" : "text-3xl")}>
          {d.city}
        </h3>
        <span className={cn("mt-2 text-white/90", large ? "text-base" : "text-xs sm:text-sm")}>{d.blurb}</span>
        <Pill large={large}>
          See flights<span className="sr-only"> to {d.city}</span>
        </Pill>
      </span>
    </Link>
  );
}

export default function Destinations() {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-gradient-to-b from-white via-mist to-accent-soft/40 py-16 sm:py-20"
    >
      <div className="container-site">
        <Reveal className="relative mb-8 flex flex-col gap-6 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              <MapPin aria-hidden className="size-4 fill-primary/15" />
              Destinations
            </p>
            <h2 id="destinations-title" className="mt-2 text-balance font-display text-4xl leading-tight text-navy sm:text-5xl lg:text-6xl">
              Where are you{" "}
              <span className="relative inline-block text-primary">
                flying to?
                <Swoosh />
              </span>
            </h2>
            <p className="mt-5 text-base text-muted">Explore top destinations, compare fares and plan your next journey.</p>
          </div>

          <FlightPath className="-top-8 right-48" />
          <Link
            href={routes.flights}
            className="group inline-flex min-h-13 shrink-0 items-center gap-3 self-start rounded-full bg-primary px-7 text-base font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-strong md:self-auto"
          >
            View all flights
            <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <StaggerList className="grid auto-rows-[minmax(13rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((d) => (
            <StaggerItem key={d.code} lift className={cn("relative", sizeClass[d.size])}>
              {/* TODO: link to /destinations/[slug] once those pages exist. */}
              <DestinationTile d={d} />
            </StaggerItem>
          ))}

          {/* Worldwide: Africa is the focus, but we quote anywhere. Fills the last two grid cells. */}
          <StaggerItem lift className="relative min-h-52 sm:col-span-2">
            <Link
              href="#enquiry"
              className="group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-primary p-6 text-white shadow-lg shadow-primary/20 sm:p-7"
            >
              <Image
                src={worldwideImage}
                alt=""
                fill
                sizes="(min-width: 1280px) 32rem, (min-width: 640px) 100vw, 100vw"
                className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/80 to-primary/10" />

              <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-white/50 bg-white/10 px-3 py-1 text-xs font-bold tracking-[0.12em] backdrop-blur-md">
                <Globe aria-hidden className="size-3.5" />
                WORLDWIDE
              </span>
              <span className="flex flex-col">
                <h3 className="font-display text-4xl leading-none">Anywhere else?</h3>
                <span className="mt-2 text-sm text-white/90">Dubai, Pakistan, India, the USA and more.</span>
                <Pill large>Get a free quote</Pill>
              </span>
            </Link>
          </StaggerItem>
        </StaggerList>
      </div>
    </section>
  );
}
