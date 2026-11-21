import Link from "next/link";
import { routes } from "@/config/site";
import { africaAirports } from "@/data/airports";
import { routeGuides } from "@/data/home";
import { formatGBP } from "@/lib/format";
import { getLiveOffers } from "@/lib/offers";
import { airportByCode } from "@/lib/search";
import { Reveal } from "@/components/motion/Reveal";
import SectionHeading from "./SectionHeading";

/**
 * Compact "Popular routes" index: one H3 per region with city chips (and a "from" fare when one is
 * live). Kept short on purpose: it is a quick way in to fares and gives search engines plain links.
 * `id="worldwide"` is the target of the Destinations "Anywhere else?" tile.
 */
export default async function RouteGuides() {
  const offers = await getLiveOffers(); // cheapest first
  const fromPrice = (code: string) => offers.find((o) => o.to === code && o.cabin === "economy");
  const isAfrica = (code: string) => africaAirports.some((a) => a.code === code);

  return (
    <section id="worldwide" aria-labelledby="guides-title" className="scroll-mt-20 bg-white py-14 sm:py-16">
      <div className="container-site">
        <SectionHeading
          id="guides-title"
          eyebrow="Popular routes"
          title="Flights from the UK to Africa and worldwide"
          className="mb-6 sm:mb-8"
        />
        <Reveal className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {routeGuides.map((g) => (
            <div key={g.id}>
              <h3 className="border-b border-line pb-2 font-display text-base text-navy">{g.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.cities.map((code) => {
                  const a = airportByCode(code);
                  const fare = fromPrice(code);
                  const href = isAfrica(code) ? `${routes.results}?to=${code}` : `${routes.quote}?to=${code}`;
                  return (
                    <li key={code}>
                      <Link
                        href={href}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-sm text-navy transition-colors hover:border-primary/50 hover:bg-mist"
                      >
                        <span className="font-semibold">{a?.city ?? code}</span>
                        {fare && <span className="tabular-nums text-muted">{formatGBP(fare.priceGBP)}*</span>}
                        <span className="sr-only">: flights to {a?.city ?? code}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </Reveal>
        <p className="mt-6 text-xs text-muted">
          *Indicative economy fares per person, recently checked. Not listed?{" "}
          <Link href={routes.quote} className="font-semibold text-primary underline-offset-4 hover:underline">
            We quote every country
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
