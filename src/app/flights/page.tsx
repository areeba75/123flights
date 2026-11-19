import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, CalendarCheck, Headset } from "lucide-react";
import FareList from "@/components/flights/FareList";
import PageHero from "@/components/flights/PageHero";
import SampleNotice from "@/components/flights/SampleNotice";
import NeedAHand from "@/components/home/NeedAHand";
import SectionHeading, { SectionCta } from "@/components/home/SectionHeading";
import { StaggerItem, StaggerList } from "@/components/motion/Reveal";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { routes, siteConfig } from "@/config/site";
import { africaAirports } from "@/data/airports";
import { heroSlides } from "@/data/home";
import { formatGBP } from "@/lib/format";
import { cheapestByDestination, getLiveOffers } from "@/lib/offers";
import { jsonLd } from "@/lib/utils";

export const metadata: Metadata = {
  title: "UK Flights to Africa & Worldwide: Compare Fares",
  description:
    "Compare indicative fares from UK airports to Lagos, Accra, Nairobi, Johannesburg and worldwide. Get a free quote: fares sent within hours.",
  alternates: { canonical: "/flights" },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
    { "@type": "ListItem", position: 2, name: "Flights", item: `${siteConfig.url}/flights` },
  ],
};

const howFaresWork = [
  { icon: BadgeCheck, title: "Indicative, not live", body: "Each fare shows when we last checked it." },
  { icon: CalendarCheck, title: "Checked for your dates", body: "We confirm availability for your trip." },
  { icon: Headset, title: "A real person replies", body: "Nothing is booked until you approve." },
];

export default async function FlightsPage() {
  const offers = await getLiveOffers();
  const cheapest = cheapestByDestination(offers);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd)} />

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Flights" }]}
        title={<>Flights from the UK to <span className="text-accent">Africa &amp; worldwide</span></>}
        intro="Tell us your trip. Fares sent within hours."
        slides={heroSlides}
      >
        <div id="enquiry" className="scroll-mt-24">
          <EnquiryForm />
        </div>
      </PageHero>

      {/* Fare browser */}
      <section aria-labelledby="fares-title" className="bg-white py-14 sm:py-16">
        <div className="container-site">
          <SectionHeading
            id="fares-title"
            eyebrow="Indicative fares"
            title={<>Fares we&apos;ve <span className="highlight">checked recently</span></>}
            action={<SectionCta href="#enquiry">Get a free quote</SectionCta>}
          />
          <div className="mb-6">
            <SampleNotice />
          </div>
          <FareList offers={offers} destinationFilter />
        </div>
      </section>

      {/* By destination */}
      <section aria-labelledby="by-dest-title" className="bg-mist py-14 sm:py-16">
        <div className="container-site">
          <SectionHeading
            id="by-dest-title"
            eyebrow="By destination"
            title="Flights to Africa by destination"
            action={<SectionCta href="#enquiry" variant="outline">Somewhere else? Ask us</SectionCta>}
          />
          <StaggerList className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {africaAirports.map((a) => {
              const offer = cheapest.get(a.code);
              return (
                <StaggerItem key={a.code} lift>
                  <Link
                    href={`${routes.results}?to=${a.code}`}
                    className="group flex min-h-24 items-center justify-between gap-4 rounded-2xl bg-white p-5 transition-shadow hover:shadow-lg"
                  >
                    <span className="flex items-center gap-4">
                      <span aria-hidden className="font-display text-3xl text-primary">{a.code}</span>
                      <span>
                        <span className="block font-bold">Flights to {a.city}</span>
                        <span className="block text-sm text-muted">{a.country}</span>
                      </span>
                    </span>
                    <span className="text-right">
                      {offer ? (
                        <>
                          <span className="block text-xs text-muted">from</span>
                          <span className="block font-bold">{formatGBP(offer.priceGBP)}</span>
                        </>
                      ) : (
                        <ArrowUpRight size={20} aria-hidden className="text-primary" />
                      )}
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerList>
          <p className="mt-4 text-sm text-muted">“From” prices are indicative economy fares per person.</p>
        </div>
      </section>

      {/* How fares work */}
      <section aria-labelledby="how-fares-title" className="bg-white py-14 sm:py-16">
        <div className="container-site">
          <SectionHeading
            id="how-fares-title"
            eyebrow="How our fares work"
            title="Clear prices, checked by people"
            action={<SectionCta href="#enquiry">Get my free quote</SectionCta>}
          />
          <StaggerList className="grid gap-5 md:grid-cols-3">
            {howFaresWork.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title} className="rounded-2xl border border-line p-6">
                <Icon size={24} aria-hidden className="text-primary" />
                <h3 className="mt-3 text-lg font-bold">{title}</h3>
                <p className="mt-1 text-muted">{body}</p>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      <NeedAHand />
    </main>
  );
}
