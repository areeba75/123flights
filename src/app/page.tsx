import type { Metadata } from "next";
import Airlines from "@/components/home/Airlines";
import Destinations from "@/components/home/Destinations";
import FareHighlights from "@/components/home/FareHighlights";
import Faqs from "@/components/home/Faqs";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import NeedAHand from "@/components/home/NeedAHand";
import RouteBoard from "@/components/home/RouteBoard";
import RouteGuides from "@/components/home/RouteGuides";
import Seasons from "@/components/home/Seasons";
import TravelPurposes from "@/components/home/TravelPurposes";
import TravelTips from "@/components/home/TravelTips";
import TrustStrip from "@/components/home/TrustStrip";
import WhyUs from "@/components/home/WhyUs";
import { popularRoutes } from "@/data/home";

export const metadata: Metadata = {
  // Title/description fall back to the root layout defaults, which are written for the homepage.
  alternates: { canonical: "/" },
};

/**
 * Homepage order (CLAUDE.md "Homepage order"). Rhythm: emotion comes from the hero video and the
 * destination photos only; everything else is calm white / mist sections with one shared header
 * style. Backgrounds alternate white ↔ mist, with two navy bands (route board, why us) as pauses.
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <FareHighlights />
      <Destinations />
      <Seasons />
      <TravelPurposes />
      <Airlines />
      <RouteBoard items={popularRoutes.filter((r) => r.from.code === "LHR")} />
      <HowItWorks />
      <WhyUs />
      <RouteGuides />
      <TravelTips />
      <Faqs />
      <NeedAHand />
    </main>
  );
}
