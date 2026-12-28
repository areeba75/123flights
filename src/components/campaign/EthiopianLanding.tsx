import FlightPlanning from "@/components/flight-details/FlightPlanning";
import PageHeading from "@/components/layout/PageHeading";
import FlightHeroImage from "@/components/flights/FlightHeroImage";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Headset, MapPin, ShieldCheck } from "lucide-react";
import AfricaQuoteButton from "@/components/africa/AfricaQuoteButton";
import CallNowButton from "@/components/africa/CallNowButton";
import CountryStickyCta from "@/components/destinations/CountryStickyCta";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import FaqHelpCard from "@/components/faq/FaqHelpCard";
import FaqSection from "@/components/faq/FaqSection";
import { airportLabel } from "@/data/airports";
import { ethiopianLanding as campaign } from "@/data/campaign-landings";
import { breadcrumbLd } from "@/lib/seo";
import { cn, jsonLd } from "@/lib/utils";
import EthiopianRoutePicker from "./EthiopianRoutePicker";

const quoteHref = `#${campaign.formId}`;
const addisAbaba = campaign.destinations.cards.find(({ key }) => key === "ADD");

export default function EthiopianLanding() {
  const { hero, form, destinations, explorer, guide, highlights } = campaign;
  const cards = [...destinations.cards].sort((a, b) => Number(b.key === "ZNZ") - Number(a.key === "ZNZ"));
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: campaign.faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <main className="bg-[#f5f8fa]">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(campaign.crumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      <section data-country-hero aria-labelledby="ethiopian-title" className="relative isolate overflow-hidden bg-navy-deep text-white">
        <div className="absolute inset-x-0 top-0 -z-20 h-48 sm:inset-0 sm:h-full">
          <FlightHeroImage src={hero.image} alt={hero.imageAlt} sizes="100vw" className="object-cover object-[center_48%] sm:object-[center_51%]" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_0%,rgba(9,29,47,.3)_26%,#091d2f_64%)] sm:bg-[linear-gradient(90deg,rgba(9,29,47,.94)_0%,rgba(9,29,47,.85)_25%,rgba(9,29,47,.7)_40%,transparent_71%)]" />
        <div className="container-site grid content-center gap-2.5 pb-5 pt-28 sm:min-h-[320px] sm:py-6 lg:gap-3">
          <Link href="/airline-deals/ethiopian-airlines" className="hidden w-fit items-center gap-1.5 text-xs font-semibold text-white/85 underline decoration-white/45 underline-offset-4 hover:text-white md:inline-flex">
            Ethiopian Airlines guide <ArrowUpRight aria-hidden className="size-3.5" />
          </Link>
          <PageHeading id="ethiopian-title" className="max-w-[16ch] font-display text-[clamp(2.15rem,4vw,4.25rem)] leading-[1.02] tracking-[-0.045em]">
            {hero.title} <span className="whitespace-nowrap text-lime">{hero.accent}</span>
          </PageHeading>
          <p className="max-w-md text-sm leading-5 text-white/85 sm:text-base sm:leading-6">
            From London Heathrow or Manchester, through Addis Ababa and onward across Africa.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <CallNowButton tone="lime" analyticsId={campaign.analyticsId} className="min-h-11 text-sm" />
          </div>
          <p className="text-xs leading-5 text-white/75">{hero.note}</p>
        </div>

      </section>

      <section id={campaign.formId} data-hide-sticky-cta aria-labelledby="ethiopian-quote-title" className="mx-auto mt-5 w-full max-w-[66rem] scroll-mt-24 px-4 sm:mt-6 sm:px-6">
        <div className="relative min-w-0 rounded-2xl border border-line bg-white p-4 shadow-sm sm:px-5">
          <EnquiryForm
            tone="light"
            layout="panel"
            dense
            extras
            analyticsId={campaign.analyticsId}
            airline={form.airline}
            destinationPlaceholder="Addis Ababa"
            destinationAirports={explorer.destinations}
            className="border-0 bg-transparent p-0 shadow-none sm:p-0"
            heading={
              <div>
                <h2 id="ethiopian-quote-title" className="font-display text-xl tracking-tight text-navy">Your Ethiopian Airlines quote</h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <ShieldCheck aria-hidden className="size-4 text-primary" /> Free, no obligation
                </p>
              </div>
            }
          />
        </div>
      </section>

      <section aria-labelledby="dest-title" className="container-site py-11 sm:py-16">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-7">
          <h2 id="dest-title" className="font-display text-3xl leading-none tracking-tight text-navy sm:text-5xl">Where will you go?</h2>
          <a href="#route-picker" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline-offset-4 hover:underline">
            Explore routes <ArrowDown aria-hidden className="size-4" />
          </a>
        </div>
        <ul aria-label={destinations.listLabel} tabIndex={0} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 outline-offset-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {cards.map((destination, index) => {
            const airport = destination.airports[0];
            const featured = index < 2;
            return (
              <li key={destination.key} className={cn(
                "group relative isolate flex min-h-[270px] w-[83%] shrink-0 snap-start items-end overflow-hidden rounded-2xl bg-navy shadow-sm sm:w-full",
                featured ? "lg:col-span-3 lg:min-h-[305px]" : "lg:col-span-2",
              )}>
                {destination.image && (
                  <Image
                    src={destination.image}
                    alt={destination.imageAlt ?? ""}
                    fill
                    sizes={`(min-width: 1024px) ${featured ? "45vw" : "31vw"}, (min-width: 640px) 48vw, 83vw`}
                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                  />
                )}
                <div className="relative w-full bg-gradient-to-t from-navy-deep/90 via-navy-deep/80 via-[calc(100%-2rem)] to-transparent px-4 pb-4 pt-12 text-white sm:px-5">
                  <p className="text-xs font-bold text-lime">{destination.tag}</p>
                  <h3 className="mt-1 font-display text-2xl leading-tight tracking-tight sm:text-[1.8rem]">{destination.title}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <AfricaQuoteButton to={airportLabel(airport)} formId={campaign.formId} srLabel={`flights to ${destination.title}`} variant="light" className="min-h-11" />
                    {destination.link && (
                      <Link href={destination.link.href} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-white underline decoration-white/60 underline-offset-4 hover:decoration-white">
                        {destination.link.label} <ArrowUpRight aria-hidden className="size-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="route-picker" aria-labelledby="explorer-title" className="container-site scroll-mt-24 pb-11 sm:pb-16">
        <div className="grid overflow-hidden rounded-[1.75rem] border border-line shadow-sm md:grid-cols-[1fr_0.9fr]">
          <div className="relative isolate flex min-h-[220px] items-end overflow-hidden bg-navy-deep p-5 text-white sm:p-8">
            {addisAbaba?.image && <Image src={addisAbaba.image} alt={addisAbaba.imageAlt ?? ""} fill sizes="(min-width: 768px) 52vw, 95vw" className="-z-20 object-cover" />}
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep via-navy-deep/38 to-transparent" />
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-white"><MapPin aria-hidden className="size-4 text-lime" /> Addis Ababa, Ethiopia</p>
              <h2 id="explorer-title" className="max-w-[16ch] font-display text-3xl leading-none tracking-tight sm:text-5xl">Find your Ethiopian Airlines route</h2>
            </div>
          </div>
          <EthiopianRoutePicker origins={explorer.origins} destinations={explorer.destinations} formId={campaign.formId} />
        </div>
      </section>

      <section aria-labelledby="trip-title" className="border-y border-line bg-white py-10 sm:py-14">
        <div className="container-site grid items-start gap-5 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
          <div className="md:sticky md:top-24">
            <h2 id="trip-title" className="font-display text-3xl leading-tight tracking-tight text-navy sm:text-4xl">Before you fly</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">Practical notes for your trip. Check official entry rules for your passport before you travel.</p>
            <Link href="/airline-deals/ethiopian-airlines" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary hover:underline">
              Read the airline guide <ArrowUpRight aria-hidden className="size-4" />
            </Link>
            <Link href="/flights-to-africa" className="flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-primary hover:underline">
              Compare flights to Africa <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {highlights?.groups.map(({ title, items }) => (
              <details key={title} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  {title} <ChevronDown aria-hidden className="size-4 shrink-0 text-primary group-open:rotate-180" />
                </summary>
                <ul className="list-disc space-y-1 pb-4 pl-5 text-sm leading-6 text-muted">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </details>
            ))}
            {guide.items.map(({ title, text, govuk }) => (
              <details key={title} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  {title} <ChevronDown aria-hidden className="size-4 shrink-0 text-primary group-open:rotate-180" />
                </summary>
                <p className="pb-4 text-sm leading-6 text-muted">
                  {text} {govuk && <a href="https://www.gov.uk/foreign-travel-advice" className="font-bold text-primary underline">GOV.UK foreign travel advice</a>}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FlightPlanning href={quoteHref} region="africa" image={hero.image} />
      <FaqSection
        id="ethiopian-faqs-title"
        eyebrow="FAQs"
        title={campaign.faqTitle}
        faqs={campaign.faqs}
        group="ethiopian-faqs"
        sectionId="faqs"
        className="py-10 sm:py-14"
        aside={
          <FaqHelpCard
            lead={<Headset aria-hidden className="size-7 text-primary" />}
            title="Questions about your trip?"
            text="Tell us your route and dates and our UK team will look at Ethiopian Airlines and other options. Free, no obligation."
            facts={{ label: "Popular destinations", items: cards.slice(0, 8).map((c) => c.title) }}
          >
            <a href={quoteHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-strong">
              Get a flight quote <ArrowRight aria-hidden className="size-4" />
            </a>
          </FaqHelpCard>
        }
      />
      <div data-hide-sticky-cta className="container-site pb-10 sm:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-navy px-5 py-5 text-white sm:px-8">
          <p className="font-display text-xl">Ready to fly with Ethiopian Airlines?</p>
          <CallNowButton tone="lime" analyticsId={campaign.analyticsId} className="min-h-11 text-sm" />
        </div>
      </div>
      <CountryStickyCta countryName={campaign.sticky} title={campaign.sticky} quoteHref={quoteHref} analyticsId={campaign.analyticsId} callPrimary />
    </main>
  );
}
