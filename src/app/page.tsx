import type { Metadata } from "next";
import Destinations from "@/components/home/Destinations";
import Faqs from "@/components/home/Faqs";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import NeedAHand from "@/components/home/NeedAHand";
import PopularRoutes from "@/components/home/PopularRoutes";
import TrustStrip from "@/components/home/TrustStrip";
import WhyUs from "@/components/home/WhyUs";

export const metadata: Metadata = {
  // Title/description fall back to the root layout defaults, which are written for the homepage.
  alternates: { canonical: "/" },};

// Order per CLAUDE.md "Homepage order". Header/Footer live in layout.tsx.
export default function Home() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <PopularRoutes />
      <HowItWorks />
      <Destinations />
      <WhyUs />
      <NeedAHand />
      <Faqs />
    </main>
  );
}
