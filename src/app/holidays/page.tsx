import type { Metadata } from "next";
import HolidayDestinations from "@/components/holidays/HolidayDestinations";
import HolidayFaqs from "@/components/holidays/HolidayFaqs";
import HolidayFinalCta from "@/components/holidays/HolidayFinalCta";
import HolidayHero from "@/components/holidays/HolidayHero";
import HolidayPlanning from "@/components/holidays/HolidayPlanning";
import HolidayStyles from "@/components/holidays/HolidayStyles";

export const metadata: Metadata = {
  title: "Holiday Quotes from the UK",
  description:
    "Plan beach, family and luxury holidays from UK airports with a real travel specialist. Tell us your destination and dates for a free, no-obligation quote.",
  alternates: { canonical: "/holidays" },
  // All sections built; holiday enquiries NOT connected yet. Keep out of search and the
  // sitemap until the page is complete and holiday enquiries are live. Not linked from the nav yet.
  robots: { index: false, follow: true },
};

/** /holidays: agent-assisted holiday enquiries (no packages, prices or availability). */
export default function HolidaysPage() {
  return (
    <main>
      <HolidayHero />
      <HolidayDestinations />
      <HolidayStyles />
      <HolidayPlanning />
      <HolidayFaqs />
      <HolidayFinalCta />
    </main>
  );
}
