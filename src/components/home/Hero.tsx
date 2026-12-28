import PageHeading from "@/components/layout/PageHeading";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import HeroBanners from "@/components/home/HeroBanners";
import { heroBannersWithPromos } from "@/lib/hero-promo";

/**
 * Homepage hero (4 Dec 2026): rotating promotional banners (HeroBanners, data in src/data/home.ts)
 * with the flight enquiry card overlapping their bottom edge. The form sits OUTSIDE the slider, so it
 * never moves or resets when a banner changes. The page H1 is static (never rotates) and visible on
 * first paint; each banner headline is an H2.
 */
export default async function Hero() {
  // Each slide carries its promo card, resolved from live fares on the server (src/lib/hero-promo.ts).
  const banners = await heroBannersWithPromos();
  return (
    <section aria-labelledby="hero-title" className="relative bg-white">
      <HeroBanners
        banners={banners}
        title={
          <PageHeading id="hero-title" className="flex items-center gap-2.5 text-sm font-semibold text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.5)] sm:text-base">
            <span aria-hidden className="h-0.5 w-6 rounded-full bg-lime" />
            Flights to Africa &amp; worldwide from the UK
          </PageHeading>
        }
      />

      {/* #enquiry: section CTAs on the homepage scroll back here. */}
      <div id="enquiry" className="container-site relative z-10 mt-4 scroll-mt-24 sm:-mt-16 lg:-mt-28">
        <EnquiryForm tone="light" hero />
      </div>
    </section>
  );
}
