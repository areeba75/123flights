import FareCard from "@/components/flights/FareCard";
import type { Offer } from "@/data/offers";
import { toFareCard } from "@/lib/fare-card";

/**
 * Up to three other LIVE fares to the same destination, shown ONLY when the viewed fare has expired
 * (client, 25 Nov 2026: not needed on live fares; the expired notice points here). Uses the shared
 * FareCard so it matches the fare tickets everywhere else. Omitted entirely when there are none.
 */
export default function AlternativeFlights({ offers, toCity }: { offers: Offer[]; toCity: string }) {
  if (!offers.length) return null;
  return (
    <section aria-labelledby="alternatives-title">
      <h2 id="alternatives-title" className="font-display text-2xl text-navy sm:text-3xl">
        Other fares to {toCity}
      </h2>
      <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {offers.map((o) => (
          <FareCard key={o.id} fare={toFareCard(o)} as="li" />
        ))}
      </ul>
    </section>
  );
}
