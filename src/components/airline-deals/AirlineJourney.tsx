import Image from "next/image";
import { Armchair, Info, MapPin, Plane, PlaneTakeoff, Route, Waypoints } from "lucide-react";
import type { AirlineDeal } from "@/data/airline-deals";
import QuoteScrollButton from "./QuoteScrollButton";

const pointIcons = [Waypoints, Armchair, Route];

/** One leg of the route line with a plane gliding along it (transform/opacity; still for reduced motion). */
function Leg({ delay }: { delay: string }) {
  return (
    <span aria-hidden className="relative mx-1 mt-6 h-0 flex-1 border-t-2 border-dashed border-primary/35 sm:mx-2 sm:mt-7">
      <span className="route-fly absolute inset-x-0 -top-2 flex items-center motion-reduce:hidden" style={{ animationDelay: delay }}>
        <Plane className="size-3.5 fill-primary text-primary" />
      </span>
    </span>
  );
}

/**
 * "Your journey with <airline>": split section. Left: an ILLUSTRATIVE connection graphic
 * (UK departure → hub → your destination), labelled as such: not an itinerary or timetable.
 * Right: three short, enquiry-focused points from `airline.journey` (facts checked on the airline's
 * own site; see journey.sources) and one CTA that scrolls to the hero's flight form, keeping its values.
 */
export default function AirlineJourney({ airline, formId }: { airline: AirlineDeal; formId: string }) {
  const { hub, journey, hero } = airline;
  const hubPhoto = hero.inset ?? hero.image;

  return (
    <section aria-labelledby="airline-journey-title" className="bg-mist py-10 sm:py-12">
      <div className="container-site grid items-center gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        {/* Visual journey */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-white to-accent-soft/70 p-4 shadow-sm ring-1 ring-line sm:p-7">
          <svg aria-hidden viewBox="0 0 400 200" fill="none" className="absolute -right-10 -top-6 h-40 w-80 opacity-60">
            <path d="M0 180 Q 200 -20 400 120" stroke="var(--color-accent-soft)" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
          </svg>
          <p className="relative text-xs font-bold uppercase tracking-[0.16em] text-muted">How a connection works</p>

          <ol className="relative mt-4 flex items-start sm:mt-5">
            <li className="flex w-20 shrink-0 flex-col items-center text-center sm:w-24">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-primary shadow-md ring-1 ring-line sm:size-14">
                <PlaneTakeoff aria-hidden className="size-5 sm:size-6" />
              </span>
              <span className="mt-2 font-display text-base leading-tight text-navy">UK</span>
              <span className="text-xs leading-tight text-muted">Departure</span>
            </li>
            <Leg delay="0s" />
            <li className="flex w-24 shrink-0 flex-col items-center text-center sm:w-28">
              <span className="relative size-14 overflow-hidden rounded-full shadow-lg shadow-primary/20 ring-4 ring-primary sm:size-16">
                <Image src={hubPhoto.src} alt="" fill sizes="4rem" className="object-cover" />
              </span>
              <span className="mt-2 font-display text-base leading-tight text-navy">{hub.code}</span>
              <span className="text-xs leading-tight text-muted">{hub.city} connection</span>
            </li>
            <Leg delay="2s" />
            <li className="flex w-20 shrink-0 flex-col items-center text-center sm:w-24">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-white shadow-md shadow-primary/30 sm:size-14">
                <MapPin aria-hidden className="size-5 sm:size-6" />
              </span>
              <span className="mt-2 font-display text-base leading-tight text-navy">Onward</span>
              <span className="text-xs leading-tight text-muted">Your destination</span>
            </li>
          </ol>

          <p className="relative mt-4 flex gap-2 rounded-xl bg-white/80 px-3 py-2 text-xs leading-5 text-muted ring-1 ring-line sm:mt-6 sm:py-2.5">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
            Illustration only, not an itinerary or timetable. Routes, stops and timings are confirmed when we quote.
          </p>
        </div>

        {/* Useful travel information */}
        <div>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            <span aria-hidden className="h-0.5 w-6 rounded-full bg-gradient-to-r from-primary to-green" />
            Your journey with {airline.name}
          </p>
          <h2 id="airline-journey-title" className="mt-2 text-balance font-display text-[1.75rem] leading-tight text-navy sm:mt-3 sm:text-4xl">
            {journey.title}
          </h2>
          {/* journey.intro is kept in the data for reuse; the first point already explains the connection. */}
          <ul className="mt-4 grid gap-2.5 sm:gap-3">
            {journey.points.map((p, i) => {
              const Icon = pointIcons[i] ?? Waypoints;
              return (
                <li key={p.title} className="flex gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm ring-1 ring-line">
                    <Icon aria-hidden className="size-[1.125rem]" />
                  </span>
                  <p className="text-sm leading-5 sm:leading-6">
                    <span className="block font-bold text-navy">{p.title}</span>
                    <span className="text-muted">{p.text}</span>
                  </p>
                </li>
              );
            })}
          </ul>

          <QuoteScrollButton targetId={formId} className="mt-5 text-sm">
            Ask about my journey
          </QuoteScrollButton>
        </div>
      </div>
    </section>
  );
}
