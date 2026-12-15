import FareCard from "@/components/flights/FareCard";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { routes } from "@/config/site";
import { regionOf } from "@/data/airports";
import { pickFares, toFareCard } from "@/lib/fare-card";
import { getLiveOffers } from "@/lib/offers";
import { airportByCode } from "@/lib/search";

const MAX = 6;

/**
 * Supporting section: up to six featured, live (unexpired) fares, one per route, Africa first (three on phones), in the shared compact
 * card. No filter panel here (that lives on /flights). Sample notice stays while offers are demo data.
 */
export default async function FeaturedDeals() {
  const offers = await getLiveOffers();
  const isAfrica = (code: string) => regionOf(airportByCode(code)) === "Africa";
  // Africa first (the site's focus), then worldwide to fill the row.
  const africa = pickFares(offers.filter((o) => isAfrica(o.to)), 4);
  const fares = [...africa, ...pickFares(offers.filter((o) => !isAfrica(o.to)), MAX - africa.length)].map(toFareCard);
  if (!fares.length) return null;

  return (
    <section aria-labelledby="deals-title" className="bg-mist py-16 sm:py-20">
      <div className="container-site">
        <SectionHeading
          id="deals-title"
          eyebrow="Fares from"
          title="Featured flight deals"
          intro="Explore starting-from fares and ask our team to check availability for your dates."
          action={
            <SectionCta href={routes.flights} variant="outline">
              See all flights
            </SectionCta>
          }
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {fares.map((f, i) => (
            <FareCard key={f.id} fare={f} as="li" variant="ticket" stacked notchClass="bg-mist" className={i >= 3 ? "max-sm:hidden" : undefined} />
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-sm leading-6 text-muted">
          {fares.some((f) => f.price)
            ? "Fares shown are starting-from prices per person in GBP for the travel period shown. Prices change often: we confirm the current fare, baggage allowance and fare conditions with you before anything is booked."
            : "Tell us your dates and we'll check the current fares, baggage allowance and fare conditions on these routes for you. Nothing is booked until you say yes."}
        </p>
      </div>
    </section>
  );
}
