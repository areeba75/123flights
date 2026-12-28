import PageHeading from "@/components/layout/PageHeading";
import FlightHeroImage from "@/components/flights/FlightHeroImage";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronRight, Headset, ShieldCheck } from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import type { AirlineCardData } from "@/data/airline-directory";
import { dealsHero } from "@/data/flight-deals";

/**
 * Airline deals hero: light editorial split (copy left, gate photo right), unlike the dark video hero
 * on the homepage. Compact on purpose so the directory starts near the fold. The photo is the LCP
 * (priority); H1 and CTAs are never animated. The logo strip shows ONLY client-supplied logos.
 */
export default function DealsHero({ logoAirlines, airlineCount }: { logoAirlines: AirlineCardData[]; airlineCount: number }) {
  const { image } = dealsHero;
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-mist">
      <div className="container-site grid items-center gap-8 pb-10 pt-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:pb-16 lg:pt-8">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
              <li className="flex items-center gap-1">
                <Link href="/" className="inline-flex min-h-11 items-center hover:text-navy">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight aria-hidden className="size-3.5" />
                <span aria-current="page" className="text-navy">
                  Airline deals
                </span>
              </li>
            </ol>
          </nav>

          <p className="mt-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            <span aria-hidden className="h-0.5 w-6 rounded-full bg-gradient-to-r from-primary to-green" />
            Airlines &amp; flight deals
          </p>
          <PageHeading id="page-title" className="mt-4 text-balance font-display text-4xl leading-[1.05] text-navy sm:text-5xl lg:text-6xl">
            Explore airlines. <span className="text-primary">Fly further.</span>
          </PageHeading>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Discover airlines connecting the UK to Africa and destinations worldwide. Explore your options and let our travel team help you
            find the right flight.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#airlines"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-strong"
            >
              Explore airlines
              <ArrowDown aria-hidden className="size-4" />
            </a>
            <Link
              href={routes.quote}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-primary bg-white px-6 text-sm font-bold text-primary transition-colors hover:bg-accent-soft"
            >
              Get a flight quote
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-navy">
            <li className="flex items-center gap-2">
              <Headset aria-hidden className="size-4 text-primary" /> London-based travel team
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck aria-hidden className="size-4 text-primary" /> Free, no-obligation quotes
            </li>
          </ul>
        </div>

        <div className="relative">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-navy shadow-xl shadow-navy/15 lg:aspect-[5/5.2]">
            <FlightHeroImage
              src={image.src}
              alt={image.alt}
              sizes="(min-width: 1280px) 30rem, (min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[50%_62%]"
            />
          </div>

          {logoAirlines.length > 0 && (
            <div className="relative mx-4 -mt-10 rounded-2xl bg-white p-4 shadow-xl shadow-navy/10 ring-1 ring-line sm:mx-8 lg:absolute lg:-left-10 lg:bottom-8 lg:mx-0 lg:mt-0 lg:w-80">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Airlines we can quote</p>
              <ul className="mt-3 grid grid-cols-3 items-center gap-x-4 gap-y-3">
                {logoAirlines.map((a) =>
                  a.logo ? (
                    <li key={a.slug} className="flex h-8 items-center justify-center">
                      <Image src={a.logo.src} alt={a.name} width={a.logo.width} height={a.logo.height} sizes="5rem" className="h-auto max-h-7 w-auto max-w-full object-contain" />
                    </li>
                  ) : null,
                )}
              </ul>
              <p className="mt-3 border-t border-line pt-3 text-xs text-muted">
                {airlineCount} airlines in our directory, and more on request.{" "}
                <a href={`tel:${siteConfig.contact.phoneIntl}`} className="font-semibold text-primary hover:underline">
                  Call {siteConfig.contact.phone}
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
