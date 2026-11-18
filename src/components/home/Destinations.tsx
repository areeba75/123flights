import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { destinations } from "@/data/home";
import { routes } from "@/config/site";
import { cn } from "@/lib/utils";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import SectionHeading from "./SectionHeading";

const sizeClass = {
  large: "sm:col-span-2 lg:row-span-2 min-h-[280px] lg:min-h-0",
  wide: "sm:col-span-2 min-h-[200px]",
  small: "min-h-[200px]",
} as const;

export default function Destinations() {
  return (
    <section id="destinations" aria-labelledby="destinations-title" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="destinations-title"
          eyebrow="Destinations"
          title="Where are you flying to?"
          intro="Flights from UK airports to cities across West, East and Southern Africa."
        />
        <StaggerList className="grid auto-rows-[minmax(200px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((d) => (
            <StaggerItem key={d.code} lift className={cn("relative", sizeClass[d.size])}>
              {/* TODO(Phase 4): link to /destinations/[slug] once those pages exist. */}
              <Link
                href={`${routes.quote}?to=${d.code}`}
                className="group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-navy p-6 text-white"
              >
                {d.image ? (
                  <>
                    <Image
                      src={d.image}
                      alt=""
                      fill
                      sizes={d.size === "small" ? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 640px) 50vw, 100vw"}
                      className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/90 to-navy/10" />
                  </>
                ) : (
                  <span
                    aria-hidden
                    className="absolute -bottom-6 -right-2 -z-10 font-display text-[9rem] leading-none text-white/[0.07] transition-transform duration-700 group-hover:-translate-y-2"
                  >
                    {d.code}
                  </span>
                )}
                <span className="self-end rounded-full border border-white/30 px-3 py-1 text-xs font-semibold tracking-[0.14em]">
                  {d.code}
                </span>
                <span>
                  <span className="block text-sm text-white/75">{d.country}</span>
                  <span className={cn("block font-display", d.size === "large" ? "text-5xl" : "text-3xl")}>
                    {d.city}
                  </span>
                  <span className="mt-1 block text-sm text-white/80">{d.blurb}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-lime">
                    Get a flight quote <ArrowUpRight size={16} aria-hidden />
                  </span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}
