import EthiopianLanding from "@/components/campaign/EthiopianLanding";
import { ethiopianLanding } from "@/data/campaign-landings";
import { campaignMetadata } from "@/lib/campaign-metadata";

/**
 * Ethiopian Airlines paid-ads landing page at the campaign URL /ethiopian-airline (8 Dec 2026). noindex, follow:
 * the indexed page for this topic is the airline guide /airline-deals/ethiopian-airlines.
 */
export const metadata = campaignMetadata(ethiopianLanding);

export default function EthiopianAirlinePage() {
  return <EthiopianLanding />;
}
