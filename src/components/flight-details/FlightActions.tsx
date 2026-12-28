import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import CallNowButton from "@/components/africa/CallNowButton";
import OpenQuoteButton from "./OpenQuoteButton";

export function FlightActions({ href }: { href?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3 max-[380px]:[&>*]:w-full">
      {href ? (
        <Link className="flight-action" href={href}>Get a flight quote <ArrowRight aria-hidden className="size-5" /></Link>
      ) : (
        <OpenQuoteButton className="flight-action">Get a flight quote</OpenQuoteButton>
      )}
      <CallNowButton label="Call now" className="isolate rounded-lg border border-white/60 bg-primary-strong px-4 shadow-none hover:bg-navy" />
    </div>
  );
}

export function FlightBanner({ place, image, href }: { place: string; image: string; href?: string }) {
  return (
    <section data-hide-sticky-cta aria-labelledby="country-cta-title" className="container-site">
      <div className="relative isolate overflow-hidden rounded-2xl bg-navy p-6 text-white sm:p-10">
        <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-navy-deep via-navy/85 to-navy/25" />
        <h2 id="country-cta-title" className="mb-5 text-balance font-display text-3xl tracking-tight sm:text-4xl">Ready to fly to {place}?</h2>
        <FlightActions href={href} />
      </div>
    </section>
  );
}
