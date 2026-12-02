import type { Metadata } from "next";
import HolidayDestinations from "@/components/holidays/HolidayDestinations";
import HolidayFaqs from "@/components/holidays/HolidayFaqs";
import HolidayFinalCta from "@/components/holidays/HolidayFinalCta";
import HolidayHero from "@/components/holidays/HolidayHero";
import HolidayPlanning from "@/components/holidays/HolidayPlanning";
import HolidayStyles from "@/components/holidays/HolidayStyles";
import WorldDestinations from "@/components/holidays/WorldDestinations";
import { breadcrumbLd } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

export const metadata: Metadata = {
  // Layout appends " | 123Flights".
  title: "Holidays & Destinations from the UK",
  description:
    "Explore worldwide destinations, beach holidays, family escapes and city breaks from the UK. Request a personalised flight or holiday quote with 123Flights.",
  alternates: { canonical: "/holidays" },
};

/**
 * /holidays: Holidays & Destinations (25 Nov 2026: the old /destinations page merged in; /destinations
 * permanently redirects here, country pages stay at /destinations/[slug]). Agent-assisted enquiries only:
 * no packages, availability or booking. Sections: hero + holiday form → destination mosaic (Africa,
 * worldwide) → holiday styles → popular escapes → how it works → FAQs → closing CTA.
 */
export default function HolidaysPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbLd([{ name: "Home", path: "/" }, { name: "Holidays & Destinations", path: "/holidays" }]))}
      />
      <HolidayHero />
      <WorldDestinations />
      <HolidayStyles />
      <HolidayDestinations />
      <HolidayPlanning />
      <HolidayFaqs />
      <HolidayFinalCta />
    </main>
  );
}
