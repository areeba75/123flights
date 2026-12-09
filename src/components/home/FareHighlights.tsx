import { Reveal } from "@/components/motion/Reveal";
import { routes } from "@/config/site";
import { regionOf, regions } from "@/data/airports";
import { pickFares, toFareCard } from "@/lib/fare-card";
import { getLiveOffers } from "@/lib/offers";
import { airportByCode } from "@/lib/search";
import FareTabs from "./FareTabs";
import SectionHeading, { SectionCta } from "./SectionHeading";

const PER_REGION = 6;

/**
 * Homepage fare preview grouped by region (tabs). Compact, photo-free cards, deliberately different
 * from the results page. Every price: "from" price, £, per person; no checked date (CLAUDE.md rule 1).
 * Regions with no live fares are left out rather than padded.
 */
export default async function FareHighlights() {
  const offers = await getLiveOffers();
  const groups = regions
    .map((region) => ({ region, fares: pickFares(offers.filter((o) => regionOf(airportByCode(o.to)) === region), PER_REGION).map(toFareCard) }))
    .filter((g) => g.fares.length > 0);
  if (!groups.length) return null;
  const priced = groups.some((g) => g.fares.some((f) => f.price));

  return (
    <section aria-labelledby="fares-title" className="bg-white py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="fares-title"
          eyebrow={priced ? "Starting-from fares" : "Popular routes"}
          title={priced ? "Flight deals from the UK" : "Popular flights from the UK"}
          intro={
            priced
              ? "Starting-from fares, Africa first and worldwide. Prices are per person and confirmed before you pay."
              : "Africa first and worldwide. Tell us your dates and we'll check fares on any of these routes for you."
          }
          action={<SectionCta href={routes.flights} variant="outline">{priced ? "See all fares" : "See all routes"}</SectionCta>}
        />
        <Reveal>
          <FareTabs groups={groups} />
        </Reveal>
      </div>
    </section>
  );
}
