import { routes } from "@/config/site";
import { airlineLogos } from "@/data/airlines";
import { getLiveOffers } from "@/lib/offers";
import AirlineMarquee from "./AirlineMarquee";
import SectionHeading, { SectionCta } from "./SectionHeading";

/**
 * "Airlines we compare": a horizontally moving banner of the airlines on our live fares.
 * Shows approved logos from src/data/airlines.ts when present, otherwise the airline's name.
 * Never "partners": no partnership is claimed (CLAUDE.md rule 4).
 */
export default async function Airlines() {
  const names = [...new Set((await getLiveOffers()).map((o) => o.airline))].sort((a, b) => a.localeCompare(b));
  if (!names.length) return null;
  const items = names.map((name) => ({ name, logo: airlineLogos[name] }));

  return (
    <section aria-labelledby="airlines-title" className="bg-white py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          id="airlines-title"
          eyebrow="Airlines"
          title="Airlines we compare"
          intro="These airlines appear on fares we've checked recently. Prefer a particular airline? Tell us and we'll check it."
          action={<SectionCta href={routes.quote} variant="outline">Ask about an airline</SectionCta>}
        />
        <AirlineMarquee items={items} label="Airlines on our recently checked fares" />
      </div>
    </section>
  );
}
