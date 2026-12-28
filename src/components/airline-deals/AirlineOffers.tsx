import FareCard from "@/components/flights/FareCard";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { routes } from "@/config/site";
import type { AirlineGuide } from "@/data/airline-guides";
import { toFareCard } from "@/lib/fare-card";
import { byPrice, getLiveOffers } from "@/lib/offers";

/**
 * Live (unexpired) offers whose `airline` exactly matches this airline's name, cheapest per route.
 * Skip the section when there are no matches. The main quote form stays available.
 */
export default async function AirlineOffers({ airline }: { airline: AirlineGuide }) {
  const seen = new Set<string>();
  const fares = (await getLiveOffers())
    .filter((o) => o.airline === airline.name && o.fareShown && o.priceGBP != null)
    .sort(byPrice)
    .filter((o) => {
      const key = `${o.from}-${o.to}-${o.cabin}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 3)
    .map(toFareCard);
  if (fares.length === 0) return null;

  return (
    <section aria-labelledby="offers-title" className="bg-white py-14 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="offers-title"
          eyebrow={airline.shortName}
          title="Starting-from fares"
          intro="Prices are per person. We confirm fares for your dates."
          action={
            <SectionCta href={routes.flights} variant="outline">
              See all flights
            </SectionCta>
          }
        />
        <ul className="mx-auto grid max-w-5xl gap-5">
          {fares.map((f) => <FareCard key={f.id} fare={f} as="li" variant="ticket" />)}
        </ul>
      </div>
    </section>
  );
}
