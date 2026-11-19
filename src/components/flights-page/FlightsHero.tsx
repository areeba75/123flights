import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Headset, MapPin, Plane, Zap } from "lucide-react";
import { routes } from "@/config/site";
import SearchTabs from "./SearchTabs";

const points = [
  { icon: MapPin, title: "UK travel agency", body: "Our team is in London" },
  { icon: Headset, title: "Expert support", body: "Real travel agents" },
  { icon: Zap, title: "Quick quotes", body: "Fares within hours" },
];

/**
 * Flights page hero: light sky, copy on the left, a photo framed like a plane window on the right,
 * and the search panel overlapping the bottom edge. The H1 and search are static (LCP-safe).
 */
export default function FlightsHero() {
  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-gradient-to-b from-accent-soft via-mist to-white">
      <div className="container-site pb-10 pt-5 sm:pb-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-sm text-muted">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center hover:text-navy">Home</Link>
            </li>
            <li aria-hidden><ChevronRight className="size-3.5" /></li>
            <li aria-current="page" className="font-semibold text-navy">Flights</li>
          </ol>
        </nav>

        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-primary shadow-sm ring-1 ring-line">
              <Plane aria-hidden className="size-4 fill-primary" /> Flights from the UK
            </p>
            <h1 id="page-title" className="mt-5 text-balance font-display text-4xl leading-[1.05] text-navy sm:text-5xl lg:text-6xl">
              Find flights to <span className="text-primary">Africa &amp; beyond</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-muted sm:text-lg">
              Compare fares our team has checked on popular routes, then let a real travel agent confirm the best option for
              your dates.
            </p>
            <ul className="mt-7 grid gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
              {points.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex items-center gap-3 sm:px-4 sm:first:pl-0">
                  <Icon aria-hidden className="size-6 shrink-0 text-primary" strokeWidth={1.75} />
                  <p className="text-sm leading-tight">
                    <span className="block font-semibold text-navy">{title}</span>
                    <span className="text-muted">{body}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Photo framed like an aircraft window. Decorative. */}
          <div aria-hidden className="relative mx-auto hidden w-full max-w-md lg:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[45%/35%] border-[14px] border-white shadow-2xl shadow-navy/20 ring-1 ring-line">
              <Image
                src="/images/destinations/cape-town.jpg"
                alt=""
                fill
                preload
                fetchPriority="high"
                sizes="28rem"
                className="object-cover"
              />
              <span className="absolute inset-0 rounded-[45%/35%] shadow-[inset_0_0_40px_rgba(6,29,52,0.35)]" />
            </div>
          </div>
        </div>

        <div className="relative mt-8 lg:-mt-10">
          <SearchTabs />
        </div>
        <p className="mt-3 text-center text-xs text-muted">
          Prefer to talk it through?{" "}
          <Link href={routes.quote} className="font-semibold text-primary underline-offset-4 hover:underline">
            Get a free quote
          </Link>
        </p>
      </div>
    </section>
  );
}
