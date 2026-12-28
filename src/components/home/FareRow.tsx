import { FeaturedFareCard } from "@/components/flights-page/FeaturedFares";
import type { Offer } from "@/data/offers";
import { destinationImage } from "@/lib/destinations";
import { airportByCode } from "@/lib/search";

export default function FareRow({ fare, estimate }: { fare: Offer; estimate?: number }) {
  const airport = airportByCode(fare.to);
  return (
    <FeaturedFareCard
      fare={fare}
      routeEstimate={estimate}
      d={{ city: airport?.city ?? fare.to, country: airport?.country ?? "", image: destinationImage(fare.to) }}
    />
  );
}
