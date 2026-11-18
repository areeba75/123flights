import Image from "next/image";
import { Plane } from "lucide-react";
import { HeroBackdrop, RouteCode } from "@/components/motion/HeroMotion";
import SearchForm from "./SearchForm";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy text-white">
      {/* LCP image: preloaded, no entrance animation. */}
      <HeroBackdrop>
        <Image
          src="/images/hero-africa.avif"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
      </HeroBackdrop>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/80 via-navy/55 to-navy/90" />

      <div className="mx-auto flex max-w-[1280px] flex-col px-4 pb-10 pt-8 sm:px-6 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-20">
        {/* "The Journey Home" — giant airport codes with a route line. Decorative. */}
        <div aria-hidden className="mb-4 flex items-center gap-3 font-display text-5xl leading-none sm:mb-6 sm:text-7xl lg:text-8xl">
          <RouteCode from="left">LHR</RouteCode>
          <span className="relative flex h-6 flex-1 items-center overflow-hidden">
            <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/50" />
            <span className="route-fly absolute inset-0 flex items-center">
              <Plane className="h-5 w-5 text-lime sm:h-7 sm:w-7" />
            </span>
          </span>
          <RouteCode from="right">LOS</RouteCode>
        </div>

        <h1 id="hero-title" className="max-w-3xl text-balance font-display text-4xl leading-[1.05] sm:text-6xl">
          Flights from the UK to Africa. <span className="text-lime">Travel Made Easy.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-base text-white/90 sm:text-lg">
          Compare indicative fares to Lagos, Accra, Nairobi and more, then send an enquiry. A real
          travel agent checks the price and comes back to you.
        </p>

        <div id="flight-search" className="mt-6 scroll-mt-24 sm:mt-8">
          <SearchForm />
          <p className="mt-3 text-sm text-white/85">
            Fares are indicative and confirmed by our team. Sending an enquiry is free and is not a booking.
          </p>
        </div>
      </div>
    </section>
  );
}
