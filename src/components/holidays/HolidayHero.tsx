import PageHeading from "@/components/layout/PageHeading";
import FlightHeroImage from "@/components/flights/FlightHeroImage";
import Link from "next/link";
import { ChevronRight, Clock, Headset, Palmtree, Plane } from "lucide-react";
import { heroCollage, type CollageImage } from "@/data/holidays";
import { cn } from "@/lib/utils";
import HolidayEnquiryForm from "./HolidayEnquiryForm";

function Photo({ img, sizes, className, priority }: { img: CollageImage; sizes: string; className?: string; priority?: boolean }) {
  return (
    <div className={cn("group absolute overflow-hidden bg-accent-soft", className)}>
      <FlightHeroImage
        src={img.src}
        alt={img.alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
      />
    </div>
  );
}

/**
 * Editorial destination collage (decorative composition; each photo has real alt text).
 * Layers: tall Maldives photo · Santorini and Cappadocia cards framed in white · round family inset ·
 * a dotted flight path with a plane. Hover zooms a photo slightly (transform only, none for reduced motion).
 */
function Collage() {
  const { main, top, bottom, inset } = heroCollage;
  return (
    <div className="relative mx-auto aspect-[10/11] w-full max-w-xl">
      <span aria-hidden className="absolute -left-6 top-10 size-56 rounded-full bg-accent-soft blur-2xl" />
      <span aria-hidden className="absolute -right-4 bottom-6 size-48 rounded-full bg-primary/10 blur-2xl" />

      <Photo img={main} priority sizes="(min-width: 1024px) 24rem, 60vw" className="left-0 top-[4%] h-[86%] w-[60%] rounded-[2.5rem] shadow-2xl shadow-navy/20" />

      {/* Dotted flight path. Drawn above the main photo but BELOW the two side photos, so it appears to fly
          out from under them. viewBox matches the 10/11 box, so viewBox units map 1:1 to percentages.
          Round dots (0-length dashes + round caps): white ring under a blue dot, visible on photos and on the
          pale background alike. The curve passes exactly through (232, 194) = the plane badge's centre. */}
      <svg aria-hidden viewBox="0 0 400 440" fill="none" className="pointer-events-none absolute inset-0 size-full">
        <g strokeLinecap="round" strokeDasharray="0 13">
          <path d="M40 430 C 40 330, 120 230, 232 194 S 352 120, 372 60" stroke="white" strokeWidth="8" />
          <path d="M40 430 C 40 330, 120 230, 232 194 S 352 120, 372 60" stroke="var(--color-primary)" strokeWidth="4" />
        </g>
      </svg>

      <Photo img={top} sizes="(min-width: 1024px) 18rem, 45vw" className="right-0 top-0 aspect-[4/3] w-[46%] rounded-3xl shadow-xl shadow-navy/15 ring-[6px] ring-white" />

      <Photo img={bottom} sizes="(min-width: 1024px) 15rem, 40vw" className="bottom-0 right-[4%] aspect-[4/5] w-[40%] rounded-3xl shadow-xl shadow-navy/15 ring-[6px] ring-white" />

      <Photo img={inset} sizes="8rem" className="bottom-[6%] left-[44%] size-24 rounded-full shadow-lg ring-[6px] ring-white sm:size-28" />

      {/* Plane centred on the path point (232/400 = 58%, 194/440 ≈ 44.1%), nose along the curve's direction. */}
      <span aria-hidden className="absolute left-[58%] top-[44.1%] flex size-10 -translate-x-1/2 -translate-y-1/2 rotate-[27deg] items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/40 ring-4 ring-white">
        <Plane className="size-5 fill-white" />
      </span>
    </div>
  );
}

/**
 * /holidays hero: light editorial layout (collage left on desktop, headline + two-step holiday form
 * right). H1 and form are static server-rendered content, visible on first paint.
 */
export default function HolidayHero() {
  return (
    <section aria-labelledby="holidays-title" className="relative isolate overflow-hidden bg-gradient-to-b from-white via-accent-soft/40 to-mist">
      {/* Soft travel motif in the background */}
      <svg aria-hidden viewBox="0 0 1200 600" fill="none" className="absolute inset-x-0 top-0 -z-10 h-full w-full opacity-60">
        <path d="M-40 520 C 260 380, 520 560, 760 360 S 1100 120, 1260 160" stroke="var(--color-accent-soft)" strokeWidth="2" strokeDasharray="2 12" strokeLinecap="round" />
      </svg>

      <div className="container-site pb-14 pt-4 sm:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-sm text-muted">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center hover:text-navy">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="font-semibold text-navy">
              Holidays &amp; Destinations
            </li>
          </ol>
        </nav>

        <div className="mt-4 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          {/* Headline + form (first on mobile) */}
          <div className="min-w-0 lg:order-2">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-primary shadow-sm ring-1 ring-line">
              <Palmtree aria-hidden className="size-4" /> Holidays &amp; destinations from the UK
            </p>
            <PageHeading id="holidays-title" className="mt-5 text-balance font-display text-4xl leading-[1.04] text-navy sm:text-5xl lg:text-6xl">
              Your next <span className="relative whitespace-nowrap text-primary">escape</span> starts here.
            </PageHeading>
            <p className="mt-4 max-w-lg text-base leading-7 text-muted sm:text-lg">
              From sun-soaked beaches to unforgettable adventures, discover places worth travelling for.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-navy">
              <li className="flex items-center gap-2">
                <Headset aria-hidden className="size-4 text-primary" /> London travel specialists
              </li>
              <li className="flex items-center gap-2">
                <Clock aria-hidden className="size-4 text-primary" /> Free, no-obligation quotes
              </li>
            </ul>

            <div id="holiday-form" className="mt-7 scroll-mt-24 rounded-3xl bg-white p-5 shadow-2xl shadow-navy/10 ring-1 ring-line sm:p-6">
              <HolidayEnquiryForm />
            </div>
          </div>

          {/* Collage (after the form on mobile, left on desktop) */}
          <div className="min-w-0 lg:order-1">
            <Collage />
          </div>
        </div>
      </div>
    </section>
  );
}
