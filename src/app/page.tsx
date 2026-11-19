import type { Metadata } from "next";
import Destinations from "@/components/home/Destinations";
import Faqs from "@/components/home/Faqs";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import NeedAHand from "@/components/home/NeedAHand";
import PopularRoutes from "@/components/home/PopularRoutes";
import RouteBoard from "@/components/home/RouteBoard";
import TrustStrip from "@/components/home/TrustStrip";
import WhyUs from "@/components/home/WhyUs";
import { popularRoutes } from "@/data/home";

export const metadata: Metadata = {
  // Title/description fall back to the root layout defaults, which are written for the homepage.
  alternates: { canonical: "/" },
};

// Order per CLAUDE.md "Homepage order". Header/Footer live in layout.tsx.
export default function Home() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <PopularRoutes />
      <HowItWorks />
      {/* Giant LHR ✈ LOS route board (moved out of the hero to keep it light). */}
      <RouteBoard items={popularRoutes.filter((r) => r.from.code === "LHR")} />
      <Destinations />
      <WhyUs />
      <NeedAHand />
      <Faqs />
    </main>
  );
}
