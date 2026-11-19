import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { routes } from "@/config/site";
import { africaAirports } from "@/data/airports";
import { routeGuides } from "@/data/home";
import { formatGBP } from "@/lib/format";
import { getLiveOffers } from "@/lib/offers";
import { airportByCode } from "@/lib/search";
import { Reveal } from "@/components/motion/Reveal";
import SectionHeading from "./SectionHeading";

/**
 * Route guides: the long SEO text from the reference site, rewritten as short, readable,
 * semantic sections (H3 per region, a paragraph, then links per city). No scroll containers.
 * `id="worldwide"` is the target of the Destinations "Anywhere else?" tile.
 */
export default async function RouteGuides() {
  const offers = await getLiveOffers(); // cheapest first
  const fromPrice = (code: string) => offers.find((o) => o.to === code && o.cabin === "economy");
  const isAfrica = (code: string) => africaAirports.some((a) => a.code === code);

  return (
    <section id="worldwide" aria-labelledby="guides-title" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="guides-title"
          eyebrow="Route guides"
          title="Flights from the UK to Africa and worldwide"
          intro="Africa is our speciality, but we quote flights to every country. Choose a city to see fares or ask for a quote."
        />
        <Reveal className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {routeGuides.map((g) => (
            <article key={g.id} className="border-t border-line pt-6">
              <h3 className="font-display text-2xl text-navy">{g.title}</h3>
              <p className="mt-2 max-w-prose text-base leading-7 text-muted">{g.body}</p>
              <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
                {g.cities.map((code) => {
                  const a = airportByCode(code);
                  const fare = fromPrice(code);
                  const href = isAfrica(code) ? `${routes.results}?to=${code}` : `${routes.quote}?to=${code}`;
                  return (
                    <li key={code} className="border-b border-line/70">
                      <Link href={href} className="group flex min-h-12 items-center justify-between gap-3 py-2 text-navy hover:text-primary">
                        <span className="font-semibold">Flights to {a?.city ?? code}</span>
                        <span className="flex items-center gap-2 text-sm text-muted">
                          {fare && <span className="tabular-nums">from {formatGBP(fare.priceGBP)}*</span>}
                          <ArrowUpRight aria-hidden className="size-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </Reveal>
        <p className="mt-8 text-xs text-muted">
          *Indicative economy fares per person, recently checked by our team. We confirm the price for your dates before you book.
        </p>
      </div>
    </section>
  );
}
