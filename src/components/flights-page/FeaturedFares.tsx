import SelectRoute from "@/components/flight-details/SelectRoute";
import { siteConfig } from "@/config/site";
import { airportLabel } from "@/data/airports";
import Image from "next/image";
import Link from "next/link";
import { Plane } from "lucide-react";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import { destinations } from "@/data/home";
import type { Offer } from "@/data/offers";
import { cabinLabel, formatGBP, stopsLabel, tripLabel } from "@/lib/format";
import { offerQuoteHref } from "@/lib/fare-card";
import { offerPath } from "@/lib/offer-slug";
import { airportByCode } from "@/lib/search";

const FEATURED = ["LOS", "ACC", "NBO", "JNB"];

/**
 * Photo-led "Featured starting-from fares": the cheapest live economy fare to four African cities.
 * Price line: from price, per person, trip type; no checked date (CLAUDE.md rule 1).
 */
export default function FeaturedFares({ offers }: { offers: Offer[] }) {
  const cards = FEATURED.map((code) => {
    const fare = offers.find((o) => o.to === code && o.cabin === "economy");
    const d = destinations.find((x) => x.code === code);
    return fare && d ? { fare, d } : null;
  }).filter(Boolean) as { fare: Offer; d: (typeof destinations)[number] }[];
  if (!cards.length) return null;

  return (
    <section aria-labelledby="featured-title" className="bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="featured-title"
          eyebrow="Latest flight deals"
          title="Featured starting-from fares"
          intro={cards.some(({ fare }) => fare.priceGBP != null) ? "Popular routes from the UK, with starting-from fares for each destination." : "Popular routes from the UK. Tell us your dates and we'll check fares for you."}
          action={<SectionCta href="#all-fares" variant="outline">View all flights</SectionCta>}
        />
        <StaggerList className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cards.map(({ fare, d }) => (
            <StaggerItem key={d.code}>
              <FeaturedFareCard fare={fare} d={d} />
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}

/** A guide route may describe a connection without publishing any fare or stop count. */
export type GuideRoute = {
  from: string;
  to: string;
  airline?: string;
  via?: string;
  badge: string;
};

export function FeaturedFareCard({ fare, d, inline = false, routeEstimate, quoteAction }: {
  fare: Offer | GuideRoute;
  d: { city: string; country: string; image?: string };
  inline?: boolean;
  routeEstimate?: number;
  quoteAction?: (className: string) => React.ReactNode;
}) {
  const offer = "id" in fare ? fare : undefined;
  const origin = airportByCode(fare.from);
  const destination = airportByCode(fare.to);
  const via = fare.via ? (airportByCode(fare.via)?.city ?? fare.via) : undefined;
  const actionClass = "flex min-h-[clamp(44px,13.2cqw,52px)] min-w-0 whitespace-nowrap items-center justify-center rounded-full bg-lime px-2 text-[clamp(14px,4.1cqw,16px)] font-bold text-navy hover:brightness-105";
  const price = offer?.fareShown ? offer.priceGBP : null;
  const amount = price ?? routeEstimate;
  const label = price == null ? "Get a quote" : "Get this fare";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden @container rounded-[26px] drop-shadow-[0_8px_14px_#09293f26] text-[#09293f] motion-safe:transition-transform motion-safe:hover:-translate-y-1">
      <div className="relative aspect-[394/270] max-h-[320px] overflow-hidden bg-navy">
        {d.image && (
          <Image
            src={d.image}
            alt=""
            fill
            sizes={inline ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 1280px) 24rem, (min-width: 640px) 50vw, 100vw"}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#061f32]/90 via-[#061f32]/15 to-transparent" />
        <h3 className="absolute inset-x-[6%] bottom-[7%] text-white">
          <span className="block text-balance font-display text-[clamp(26px,9.1cqw,36px)] leading-[1.1] tracking-tight">{d.city}</span>
          <span className="block text-[clamp(14px,4.1cqw,16px)] font-semibold">{d.country}</span>
        </h3>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-[2cqw] bg-white [mask-image:radial-gradient(circle_at_bottom_left,transparent_3cqw,black_calc(3cqw+1px)),radial-gradient(circle_at_bottom_right,transparent_3cqw,black_calc(3cqw+1px))] [mask-composite:intersect] px-[6%] py-[5%]">
        <p className="flex items-center gap-[3.6cqw] text-[clamp(20px,6.1cqw,24px)] font-bold leading-tight">
          {fare.from}
          <span aria-hidden className="flex flex-1 items-center gap-[3.6cqw]">
            <span className="flex-1 border-t-2 border-dotted border-[#94acbf]" />
            <Plane className="size-[clamp(16px,5cqw,20px)] rotate-45 fill-current" />
            <span className="flex-1 border-t-2 border-dotted border-[#94acbf]" />
          </span>
          {fare.to}
        </p>
        <p className="text-[clamp(13px,3.8cqw,15px)] text-muted">
          {"badge" in fare ? fare.badge : stopsLabel(fare.stops)}
          {fare.airline && ` with ${fare.airline}`}
          {via && ` via ${via}`}
        </p>
      </div>
      <div className="relative bg-[#09293f] p-[6%] pt-[5%] text-white [mask-image:radial-gradient(circle_at_top_left,transparent_3cqw,black_calc(3cqw+1px)),radial-gradient(circle_at_top_right,transparent_3cqw,black_calc(3cqw+1px))] [mask-composite:intersect]">
        <div className="mb-[5cqw] flex items-end justify-between gap-2">
          <p className="leading-none">
            {amount != null && <span className="mb-1 block text-xs">Starting from</span>}
            <strong className="font-display text-[clamp(30px,11.2cqw,44px)] tracking-tight">{amount == null ? "On call" : formatGBP(amount)}</strong>
          </p>
          <span className="text-right text-[clamp(12px,3.55cqw,14px)] leading-tight">
            {amount != null && <span className="block">Per person</span>}
            {offer && (price != null || !routeEstimate) ? `${tripLabel[offer.trip]}, ${cabinLabel[offer.cabin]}`.toLowerCase() : routeEstimate ? "Route estimate" : "Your dates"}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-[2.5cqw]">
          {quoteAction ? quoteAction(actionClass) : inline && origin && destination ? (
            <SelectRoute
              className={actionClass}
              prefill={{
                from: airportLabel(origin),
                to: airportLabel(destination),
                route: fare.airline ? { airline: fare.airline, trip: offer?.trip, cabin: offer?.cabin, offerId: offer?.fareShown ? offer.id : undefined } : undefined,
              }}
            >
              {label}<span className="sr-only"> Select {airportLabel(origin)} to {d.city}{fare.airline && ` with ${fare.airline}`}</span>
            </SelectRoute>
          ) : offer && (
            <Link href={price == null ? offerQuoteHref(offer) : offerPath(offer)} className={actionClass}>
              {label}<span className="sr-only"> for {d.city} with {fare.airline}</span>
            </Link>
          )}
          <a href={`tel:${siteConfig.contact.phoneIntl}`} className="inline-flex min-h-[clamp(44px,13.2cqw,52px)] min-w-0 whitespace-nowrap items-center justify-center gap-1.5 rounded-full border-2 border-white/55 px-2 text-[clamp(14px,4.1cqw,16px)] font-bold hover:bg-white hover:text-navy">
            Call us<span className="sr-only"> about flights to {d.city}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
