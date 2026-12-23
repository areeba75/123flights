import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading, { SectionCta } from "./SectionHeading";
import { routes } from "@/config/site";
import { seasons, type Season } from "@/data/home";
import { seasonPath } from "@/data/season-guides";
import type { Offer } from "@/data/offers";
import { formatGBP } from "@/lib/format";
import { getLiveOffers } from "@/lib/offers";
import { airportByCode } from "@/lib/search";

const MIN_OVERLAP_DAYS = 7;
const day = (iso: string) => Date.parse(`${iso}T00:00:00Z`) / 864e5;

const photos: Record<string, string> = {
  christmas: "/images/flights/family-gate.jpg",
  easter: "/images/holidays/styles/city-breaks.jpg",
  summer: "/images/holidays/styles/beach.jpg",
  "winter-sun": "/images/destinations/cape-town.jpg",
};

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

export default async function Seasons() {
  const offers = await getLiveOffers(); // sorted cheapest first

  return (
    <section aria-labelledby="seasons-title">
      <div className="container-site">
        <SectionHeading id="seasons-title" eyebrow="Plan ahead" title="Plan around the holidays"
          intro="Busy holiday dates fill up first. Tell us your plans early and we'll find the best options."
          action={<SectionCta href={routes.quote}>Get a flight quote</SectionCta>} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {seasons.map((s, index) => {
            const fare = seasonFare(s, offers);
            return (
              <article key={s.id} className="group relative flex flex-col rounded-3xl bg-white shadow-lg shadow-navy/10">
                <div className="relative aspect-[5/4] overflow-hidden rounded-t-3xl">
                  <Image src={photos[s.id] ?? s.image} alt="" fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                </div>
                <span className={`absolute -top-2 left-5 rounded-xl px-4 py-2 text-sm font-bold text-navy shadow-sm ${index % 2 ? "bg-emerald-200" : "bg-orange-200"}`}>{s.months}</span>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl leading-tight xl:text-2xl">{s.title}</h3>
                  <p className="mb-4 mt-2 text-sm leading-relaxed">{s.body}</p>
                  {fare && <p className="mb-4 font-bold">{airportByCode(fare.to)?.city ?? fare.to} from {formatGBP(fare.priceGBP)} per person</p>}
                  <Link href={seasonPath(s.id)} className="home-button mt-auto after:absolute after:inset-0 after:rounded-3xl">
                    Explore holiday dates <ArrowRight aria-hidden size={16} />
                    <span className="sr-only">: {s.title}</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
