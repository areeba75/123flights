import SampleNotice from "@/components/flights/SampleNotice";
import { Reveal } from "@/components/motion/Reveal";
import { routes } from "@/config/site";
import { regionOf, regions } from "@/data/airports";
import type { Offer } from "@/data/offers";
import { formatDate, formatGBP, formatMonth, stopsLabel, tripLabel } from "@/lib/format";
import { getLiveOffers } from "@/lib/offers";
import { airportByCode } from "@/lib/search";
import FareTabs, { type FareCardData } from "./FareTabs";
import SectionHeading, { SectionCta } from "./SectionHeading";

const PER_REGION = 6;

/** Featured fares first, then the cheapest others, one per route (economy only). */
function pick(offers: Offer[]) {
  const seen = new Set<string>();
  const out: Offer[] = [];
  for (const o of [...offers.filter((x) => x.featured), ...offers]) {
    const key = `${o.from}-${o.to}`;
    if (seen.has(key) || o.cabin !== "economy") continue;
    seen.add(key);
    out.push(o);
    if (out.length === PER_REGION) break;
  }
  return out;
}

function toCard(o: Offer): FareCardData {
  const via = o.via ? (airportByCode(o.via)?.city ?? o.via) : undefined;
  const start = formatMonth(o.travelFrom);
  const end = formatMonth(o.travelTo);
  return {
    id: o.id,
    fromCity: airportByCode(o.from)?.city ?? o.from,
    toCity: airportByCode(o.to)?.city ?? o.to,
    fromCode: o.from,
    toCode: o.to,
    airline: o.airline,
    stops: stopsLabel(o.stops, via),
    trip: tripLabel[o.trip],
    // "Jan – Mar 2027" within one year, "Nov 2026 – Feb 2027" across years.
    travel: start === end ? start : start.slice(-4) === end.slice(-4) ? `${start.slice(0, -5)} – ${end}` : `${start} – ${end}`,
    price: formatGBP(o.priceGBP),
    checked: formatDate(o.lastChecked),
  };
}

/**
 * Homepage fare preview grouped by region (tabs). Compact, photo-free cards, deliberately different
 * from the results page. Every price: indicative, £, per person, last checked (CLAUDE.md rule 1).
 * Regions with no live fares are left out rather than padded.
 */
export default async function FareHighlights() {
  const offers = await getLiveOffers();
  const groups = regions
    .map((region) => ({ region, fares: pick(offers.filter((o) => regionOf(airportByCode(o.to)) === region)).map(toCard) }))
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
