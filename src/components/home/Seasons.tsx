import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Flower2, Gift, MapPin, Palmtree, Plane, Sun, Tag } from "lucide-react";
import Carousel from "@/components/motion/Carousel";
import { Reveal } from "@/components/motion/Reveal";
import { routes } from "@/config/site";
import { seasons, type Season } from "@/data/home";
import { seasonPath } from "@/data/season-guides";
import type { Offer } from "@/data/offers";
import { formatGBP } from "@/lib/format";
import { getLiveOffers } from "@/lib/offers";
import { airportByCode } from "@/lib/search";

const MIN_OVERLAP_DAYS = 7;
const day = (iso: string) => Date.parse(`${iso}T00:00:00Z`) / 864e5;

const icons = { gift: Gift, flower: Flower2, sun: Sun, palm: Palmtree } satisfies Record<Season["icon"], typeof Gift>;

/** Days a fare's travel window shares with the season (0 if none, or when the fare has no publishable window). */
function overlapDays(o: Offer, s: Season) {
  if (!o.travelFrom || !o.travelTo) return 0;
  return Math.max(0, Math.min(day(o.travelTo), day(s.window.to)) - Math.max(day(o.travelFrom), day(s.window.from)) + 1);
}

/**
 * Cheapest live fare to one of the season's destinations that was seen for at least a week of the
 * season's dates. Otherwise no price: we never show a fare for dates it wasn't seen for, and never
 * one that only grazes the season.
 */
function seasonFare(s: Season, offers: Offer[]) {
  // Supplier-verified fares only (priceGBP is null for route cards, 5 Dec 2026 rule).
  return offers.find(
    (o): o is Offer & { priceGBP: number } =>
      o.priceGBP != null && s.destinations.includes(o.to) && o.cabin === "economy" && overlapDays(o, s) >= MIN_OVERLAP_DAYS,
  );
}

/**
 * "Plan around the holidays" (redesigned 4 Dec 2026 to the client's mock-up): airy tinted band with a faint
 * flight trail, brush underline under "holidays", photo cards with a date pill, title icon, destination chips,
 * an honest price row ("from" fare only when a live fare matches the dates, otherwise "Ask our team") and a
 * soft full-width CTA. The card links to the quote form with the season noted (?season=<id>), client 25 Nov 2026.
 */
export default async function Seasons() {
  const offers = await getLiveOffers(); // sorted cheapest first

  return (
    <section aria-labelledby="seasons-title" className="relative isolate overflow-hidden bg-white py-16 sm:py-24">
      {/* Background image (client, 4 Dec 2026: public/bg/Plan Around the Holidays.png, optimised to webp). The
          artwork contains its own text and cards, so it is faded and softly blurred: it gives the colour, palm
          leaf and airy feel without a readable second copy behind the real section. Decorative, lazy-loaded. */}
      <Image
        src="/images/home/plan-holidays-bg.webp"
        alt=""
        fill
        // Under a 2.5rem blur, half resolution is visually identical and much lighter.
        sizes="50vw"
        className="-z-20 scale-110 object-cover opacity-60 blur-[2.5rem] saturate-150"
      />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-white/60 via-white/20 to-white/70" />
      {/* Decorative flight trail + plane (top right). */}
      <svg aria-hidden viewBox="0 0 600 200" fill="none" className="pointer-events-none absolute -right-10 top-6 -z-10 hidden w-[36rem] max-w-[60%] text-primary lg:block">
        <path d="M10 190 C 180 170, 380 110, 560 40" stroke="url(#season-trail)" strokeWidth="3" strokeLinecap="round" />
        <defs>
          <linearGradient id="season-trail" x1="10" y1="190" x2="560" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="currentColor" stopOpacity="0" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0.35" />
          </linearGradient>
        </defs>
      </svg>
      <Plane aria-hidden className="pointer-events-none absolute right-[14%] top-10 -z-10 hidden size-7 -rotate-12 fill-primary/30 text-primary/40 lg:block" />

      <div className="container-site">
        <Reveal className="mb-8 flex flex-col gap-6 sm:mb-10 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-2xl">
            <h2 id="seasons-title" className="text-balance font-display text-3xl leading-tight text-navy sm:text-4xl lg:text-5xl">
              Plan around the{" "}
              <span className="relative inline-block whitespace-nowrap">
                holidays
                <svg aria-hidden viewBox="0 0 220 16" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-primary">
                  <path d="M3 11 C 60 4, 150 3, 217 8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.85" />
                </svg>
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted">
              Busy holiday dates fill up first. Tell us your plans early and we&apos;ll find the best options.
            </p>
          </div>
          <Link
            href={routes.quote}
            className="group inline-flex min-h-13 shrink-0 items-center gap-2.5 self-start rounded-full bg-gradient-to-r from-primary-strong to-primary px-7 text-base font-bold text-white shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5 motion-reduce:transition-none md:self-auto"
          >
            Get a flight quote
            <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </Reveal>

        {/* Swipeable on phones and tablets; a static row of four on desktop. */}
        <Reveal>
          <Carousel
            label="Seasonal offers"
            autoPlayMs={0}
            itemClassName="w-[82%] sm:w-[calc(50%-0.625rem)] lg:w-auto lg:flex-1"
            trackClassName="lg:gap-5 lg:overflow-visible"
          >
            {seasons.map((s) => {
              const fare = seasonFare(s, offers);
              const places = s.destinations.map((c) => airportByCode(c)?.city ?? c);
              const fareCity = fare ? (airportByCode(fare.to)?.city ?? fare.to) : undefined;
              const Icon = icons[s.icon];
              return (
                <article
                  key={s.id}
                  className="group relative flex w-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-xl shadow-navy/[0.07] ring-1 ring-line/70 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy/10 motion-reduce:transition-none"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-navy">
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 16rem, (min-width: 640px) 50vw, 82vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                    />
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-navy shadow-md shadow-black/10">
                      <CalendarDays aria-hidden className="size-4 text-primary" /> {s.months}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-5 pb-5 pt-5 lg:px-4">
                    <div className="flex items-center gap-3">
                      <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-primary lg:size-9">
                        <Icon className="size-5" />
                      </span>
                      <h3 className="font-display text-xl leading-tight text-navy lg:text-lg">{s.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-muted">{s.body}</p>

                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Destinations">
                      {places.map((p, i) => (
                        <li key={p} className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs font-medium text-navy">
                          {i === 0 && <MapPin aria-hidden className="size-3.5 text-primary" />}
                          {p}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-5">
                      <div className="flex items-center gap-3 border-t border-line pt-4">
                        {fare ? (
                          <>
                            <Plane aria-hidden className="size-6 shrink-0 text-navy/70" />
                            <p className="text-xs leading-5 text-muted">
                              {fareCity} from
                              <span className="block">
                                <span className="font-display text-2xl tabular-nums leading-tight text-navy">{formatGBP(fare.priceGBP)}</span>{" "}
                                <span className="text-sm">per person</span>
                              </span>
                            </p>
                          </>
                        ) : (
                          <>
                            <Tag aria-hidden className="size-6 shrink-0 text-navy/70" />
                            <p className="text-xs leading-5 text-muted">
                              Prices for these dates
                              <span className="block font-display text-lg leading-tight text-navy">Ask our team</span>
                            </p>
                          </>
                        )}
                      </div>
                      <Link
                        href={seasonPath(s.id)}
                        className="mt-4 flex min-h-12 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-accent-soft px-3 text-sm lg:px-2 font-bold text-primary-strong transition-colors after:absolute after:inset-0 after:rounded-[1.75rem] group-hover:bg-primary group-hover:text-white"
                      >
                        Explore these dates
                        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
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
