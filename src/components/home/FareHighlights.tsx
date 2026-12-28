import { Reveal } from "@/components/motion/Reveal";
import { routes } from "@/config/site";
import { regionOf, regions } from "@/data/airports";
import { currentEstimates } from "@/lib/route-estimates";
import FareRow from "./FareRow";
import { pickFares } from "@/lib/fare-card";
import { getLiveOffers } from "@/lib/offers";
import { airportByCode } from "@/lib/search";
import FareTabs from "./FareTabs";
import SectionHeading, { SectionCta } from "./SectionHeading";

const PER_REGION = 6;

export default async function FareHighlights() {
  const [offers, estimates] = await Promise.all([getLiveOffers(), currentEstimates()]);
  const groups = regions
    .map((region) => ({ region, fares: pickFares(offers.filter((o) => regionOf(airportByCode(o.to)) === region), PER_REGION) }))
    .filter((g) => g.fares.length > 0);
  if (!groups.length) return null;
  const priced = groups.some((g) => g.fares.some((f) => f.fareShown));

  return (
    <section aria-labelledby="fares-title" className="bg-white py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="fares-title"
          eyebrow={priced ? "Starting-from fares" : "Popular routes"}
          title={priced ? "Flight deals from the UK" : "Popular flights from the UK"}
          intro={
            Object.keys(estimates).length ? "Starting prices are per person for economy returns across airlines. Ask us for a quote for the airline and dates you prefer." : priced
              ? "Starting-from fares, Africa first and worldwide. Prices are per person and confirmed before you pay."
              : "Africa first and worldwide. Tell us your dates and we'll check fares on any of these routes for you."
          }
          action={<SectionCta href={routes.flights} variant="outline">{priced ? "See all fares" : "See all routes"}</SectionCta>}
        />
        <Reveal>
          <FareTabs groups={groups.map(({ region, fares }) => ({
            region,
            fares: fares.map(fare => (
              <FareRow key={fare.id} fare={fare} estimate={fare.trip === "return" ? estimates[`${fare.from}-${fare.to}`] : undefined} />
            )),
          }))} />
        </Reveal>
      </div>
    </section>
  );
}
