import CampaignLanding from "@/components/campaign/CampaignLanding";
import { caribbeanLanding } from "@/data/campaign-landings";
import { campaignMetadata } from "@/lib/campaign-metadata";

/** Caribbean paid-ads landing page at the campaign URL /flights-to-caribbean (8 Dec 2026). Indexed, in the sitemap. */
export const metadata = campaignMetadata(caribbeanLanding);

export default function FlightsToCaribbeanPage() {
  return <CampaignLanding />;
}
