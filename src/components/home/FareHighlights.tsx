import SampleNotice from "@/components/flights/SampleNotice";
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
 * from the results page. Every price: indicative, £, per person, last checked (CLAUDE.md rule 1).
 * Regions with no live fares are left out rather than padded.
 */
export default async function FareHighlights() {
  const offers = await getLiveOffers();
  const groups = regions
    .map((region) => ({ region, fares: pickFares(offers.filter((o) => regionOf(airportByCode(o.to)) === region), PER_REGION).map(toFareCard) }))
    .filter((g) => g.fares.length > 0);
  if (!groups.length) return null;

  return (
    <section aria-labelledby="fares-title" className="bg-white py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="fares-title"
          eyebrow="Recently checked fares"
          title="Flight deals from the UK"
          intro="Indicative fares our team has recently checked, Africa first and worldwide. Prices are per person and confirmed before you pay."
          action={<SectionCta href={routes.flights} variant="outline">See all fares</SectionCta>}
        />
        <div className="mb-6">
          <SampleNotice />
        </div>
        <Reveal>
          <FareTabs groups={groups} />
        </Reveal>
      </div>
    </section>
  );
}
