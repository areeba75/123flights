import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import Carousel from "@/components/motion/Carousel";
import { Reveal } from "@/components/motion/Reveal";
import { routes } from "@/config/site";
import { seasons, type Season } from "@/data/home";
import type { Offer } from "@/data/offers";
import { formatGBP } from "@/lib/format";
import { getLiveOffers } from "@/lib/offers";
import { airportByCode } from "@/lib/search";
import SectionHeading, { SectionCta } from "./SectionHeading";

const MIN_OVERLAP_DAYS = 7;
const day = (iso: string) => Date.parse(`${iso}T00:00:00Z`) / 864e5;

/** Days a fare's travel window shares with the season (0 if none). */
function overlapDays(o: Offer, s: Season) {
  return Math.max(0, Math.min(day(o.travelTo), day(s.window.to)) - Math.max(day(o.travelFrom), day(s.window.from)) + 1);
}

/**
 * Cheapest live fare to one of the season's destinations that was seen for at least a week of the
 * season's dates. Otherwise no price: we never show a fare for dates it wasn't seen for, and never
 * one that only grazes the season.
 */
function seasonFare(s: Season, offers: Offer[]) {
  return offers.find((o) => s.destinations.includes(o.to) && o.cabin === "economy" && overlapDays(o, s) >= MIN_OVERLAP_DAYS);
}

/**
 * Seasonal offers: photo-led cards with an honest "from" fare when one matches the dates. The card links to the
 * quote form with the season noted (?season=<id>), not to one fare's page (client, 25 Nov 2026): a season card
 * covers several destinations, so the visitor plans the trip rather than landing on a single flight.
 */
export default async function Seasons() {
  const offers = await getLiveOffers(); // sorted cheapest first

  return (
    <section aria-labelledby="seasons-title" className="bg-white py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="seasons-title"
          eyebrow="Seasonal offers"
          title="Plan around the holidays"
          intro="Busy holiday dates fill up first. Tell us your plans early and we'll find the best options."
          action={<SectionCta href={routes.quote}>Get a flight quote</SectionCta>}
        />
        {/* Swipeable on phones and tablets; a static row of four on desktop. */}
        <Reveal>
          <Carousel
            label="Seasonal offers"
            autoPlayMs={0}
            itemClassName="w-[80%] sm:w-[calc(50%-0.625rem)] lg:w-auto lg:flex-1"
            trackClassName="lg:gap-4 lg:overflow-visible"
          >
            {seasons.map((s) => {
              const fare = seasonFare(s, offers);
              const places = s.destinations.map((c) => airportByCode(c)?.city ?? c);
              const fareCity = fare ? (airportByCode(fare.to)?.city ?? fare.to) : undefined;
              return (
                <article key={s.id} className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg hover:shadow-navy/5">
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 16rem, (min-width: 640px) 50vw, 80vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-navy backdrop-blur">
                      <CalendarDays aria-hidden className="size-3.5 text-primary" /> {s.months}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl text-navy">{s.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{s.body}</p>
                    <p className="mt-3 text-sm text-navy">
                      <span className="sr-only">Destinations: </span>
                      {places.join(" · ")}
                    </p>
                    <div className="mt-auto flex flex-col items-start gap-1 border-t border-line pt-4">
                      {fare ? (
                        <p className="text-xs leading-5 text-muted">
                          {fareCity} from
                          <span className="block font-display text-xl tabular-nums leading-tight text-navy">{formatGBP(fare.priceGBP)}</span>
                          indicative, per person
                        </p>
                      ) : (
                        <p className="text-xs leading-5 text-muted">
                          Prices for these dates
                          <span className="block font-display text-base text-navy">Ask our team</span>
                        </p>
                      )}
                      <Link
                        href={`${routes.quote}?season=${s.id}`}
                        className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-bold text-primary after:absolute after:inset-0 after:rounded-2xl"
                      >
                        Get a quote for these dates <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                        <span className="sr-only">: {s.title}</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
