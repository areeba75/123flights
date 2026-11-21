import { routes } from "@/config/site";
import { airlineLogos } from "@/data/airlines";
import { getLiveOffers } from "@/lib/offers";
import AirlineMarquee from "./AirlineMarquee";
import SectionHeading, { SectionCta } from "./SectionHeading";

/**
 * "Airlines we compare": a horizontally moving banner of airline logos (src/data/airlines.ts).
 * Airlines on our live fares that have no logo yet are listed by name underneath.
 * Never "partners": no partnership is claimed (CLAUDE.md rule 4).
 */
export default async function Airlines() {
  const byName = (a: string, b: string) => a.localeCompare(b);
  const items = Object.entries(airlineLogos)
    .sort(([a], [b]) => byName(a, b))
    .map(([name, logo]) => ({ name, logo }));
  const others = [...new Set((await getLiveOffers()).map((o) => o.airline))]
    .filter((name) => !airlineLogos[name])
    .sort(byName);
  if (!items.length) return null;

  return (
    <section aria-labelledby="airlines-title" className="bg-white py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="airlines-title"
          eyebrow="Airlines"
          title="Airlines we compare"
          intro="We compare fares across major airlines flying from the UK. Prefer a particular airline? Tell us and we'll check it."
          action={<SectionCta href={routes.quote} variant="outline">Ask about an airline</SectionCta>}
        />
        <AirlineMarquee items={items} label="Airlines we compare" />
        {others.length > 0 && (
          <p className="mt-2 text-sm text-muted">
            Also on our recent fares: {others.join(", ")}.
          </p>
        )}
      </div>
    </section>
  );
}
