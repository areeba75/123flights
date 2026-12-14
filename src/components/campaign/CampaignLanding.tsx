import FlightHeroImage from "@/components/flights/FlightHeroImage";
﻿import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronDown, Headset, Luggage, Palmtree, Route, ShieldCheck } from "lucide-react";
import AfricaQuoteButton from "@/components/africa/AfricaQuoteButton";
import CallLink from "@/components/africa/CallLink";
import RouteExplorer from "@/components/africa/RouteExplorer";
import CountryStickyCta from "@/components/destinations/CountryStickyCta";
import PhotoCredits from "@/components/destinations/PhotoCredits";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import FaqSection from "@/components/faq/FaqSection";
import { airportLabel, type Airport } from "@/data/airports";
import { airlineGuideLogo, airlineGuidePath, airlineGuides } from "@/data/airline-guides";
import { caribbeanLanding as campaign, caribbeanDestinationHighlights, portOfSpainPhoto } from "@/data/campaign-landings";
import { explorePhotos } from "@/data/explore-photos";
import { breadcrumbLd } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

const photoSizes = "(min-width: 1024px) 21rem, (min-width: 640px) 46vw, 86vw";
const quoteHref = `#${campaign.formId}`;
const quoteClass = "inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-white hover:bg-primary-strong";
const airportOption = (airport: Airport) => ({
  code: airport.code,
  city: airport.city,
  country: airport.country,
  label: airportLabel(airport),
});
const whyIcons = [Headset, Route, Luggage, ShieldCheck];

export default function CampaignLanding() {
  const { hero, destinations, explorer, form, guide, final } = campaign;
  const featured = ["bb", "ag", "gd"].flatMap((key) => destinations.cards.find((card) => card.key === key) ?? []);
  const credits = destinations.cards.flatMap(({ title, credit }) => credit ? [{ name: title, credit }] : []);
  credits.push({ name: "Port of Spain", credit: portOfSpainPhoto.credit });
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: campaign.faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const arrivalOptions = explorer.destinations.map((airport) => ({
    ...airportOption(airport),
    highlights: caribbeanDestinationHighlights[airport.code],
    image: airport.code === "POS" ? portOfSpainPhoto.src : destinations.cards.find((card) =>
      card.airports.some(({ code }) => code === airport.code),
    )?.image,
  }));

  return (
    <main id="main" className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbLd(campaign.crumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      <section data-country-hero aria-labelledby="campaign-title" className="relative isolate overflow-hidden bg-navy-deep text-white">
        <FlightHeroImage src={hero.image} alt={hero.imageAlt} sizes="100vw" className="-z-20 object-cover object-[50%_58%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/85 via-navy-deep/65 via-52% to-navy-deep/25 lg:bg-gradient-to-r lg:from-navy-deep/92 lg:via-navy-deep/65 lg:to-transparent" />
        <div className="container-site grid content-center gap-4 py-5 sm:min-h-80 sm:py-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-8">
          <div className="grid min-w-0 gap-2.5">
            <h1 id="campaign-title" className="max-w-xl font-display text-[clamp(2rem,4.1vw,4.4rem)] leading-[1.02] tracking-tight">
              {hero.title} <span className="whitespace-nowrap text-lime">{hero.accent}</span>
            </h1>
            <p className="max-w-md text-sm leading-5 text-white/95 sm:text-base sm:leading-6">
              From beach breaks to visits back home, tell our UK team where you want to go and when.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a href={quoteHref} className={quoteClass}>
                Get Your Free Flight Quote <ArrowDown aria-hidden className="size-4" />
              </a>
              <CallLink label="Speak to Our Travel Team" analyticsId={campaign.analyticsId} className="hidden text-sm text-white underline underline-offset-4 sm:inline-flex" />
              <CallLink label="Call" analyticsId={campaign.analyticsId} className="gap-1 text-sm text-white underline underline-offset-4 sm:hidden" />
            </div>
          </div>

          <nav aria-label="Popular Caribbean islands" className="min-w-0 lg:pb-1">
            <p className="mb-2 text-xs font-bold tracking-wide text-white">Popular islands</p>
            <ul className="grid max-w-md grid-cols-3 gap-2 lg:max-w-none">
              {featured.map((island) => (
                <li key={island.key} className="min-w-0">
                  <AfricaQuoteButton
                    to={airportLabel(island.airports[0])}
                    formId={campaign.formId}
                    label={island.title}
                    srLabel="prefill your flight quote"
                    image={island.image}
                    className="relative isolate flex min-h-16 w-full items-end justify-start overflow-hidden rounded-xl border border-white/35 px-2 pb-2 text-xs text-white sm:min-h-20 sm:text-sm lg:min-h-28"
                  />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section id={campaign.formId} data-hide-sticky-cta aria-labelledby="caribbean-form-title" className="scroll-mt-24 bg-mist px-4 py-4 sm:px-6 sm:py-5">
        <div className="relative mx-auto max-w-[66rem] rounded-2xl border border-line bg-white px-4 py-3.5 shadow-sm sm:px-5">
          <EnquiryForm
            tone="light"
            layout="panel"
            dense
            extras
            analyticsId={campaign.analyticsId}
            destinationPlaceholder="Barbados"
            destinationAirports={explorer.destinations}
            className="border-0 bg-transparent p-0 shadow-none sm:p-0"
            heading={
              <div>
                <h2 id="caribbean-form-title" className="font-display text-xl tracking-tight text-navy">{form.heading}</h2>
                <p className="mt-1 text-xs text-muted">Free, no obligation</p>
              </div>
            }
          />
        </div>
      </section>

      <section aria-labelledby="dest-title" className="container-site py-10 sm:py-14">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-7">
          <div>
            <h2 id="dest-title" className="font-display text-3xl tracking-tight text-navy sm:text-5xl">Find your Caribbean island</h2>
            <p className="mt-2 text-sm text-muted sm:text-base">Choose an island to start your quote.</p>
          </div>
          <a href="#caribbean-routes" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary hover:underline">
            Explore UK departures <ArrowDown aria-hidden className="size-4" />
          </a>
        </div>
        <ul aria-label={destinations.listLabel} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {destinations.cards.map((island, index) => (
            <li key={island.key} className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm ${index === 0 ? "sm:col-span-2 lg:col-span-3" : index === 1 || index >= 5 ? "lg:col-span-3" : "lg:col-span-2"}`}>
              <div className="relative isolate flex min-h-40 items-end overflow-hidden bg-navy p-4 text-white sm:min-h-44">
                {island.image && <Image src={island.image} alt={island.imageAlt ?? ""} fill sizes={index < 2 || index >= 5 ? "(min-width: 640px) 50vw, 85vw" : photoSizes} className="-z-20 object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />}
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/85 via-navy-deep/20 via-42% to-transparent to-65%" />
                <h3 className="font-display text-2xl leading-tight tracking-tight">{island.title}</h3>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <p className="flex-1 text-sm leading-relaxed text-muted">{island.line}</p>
                {island.tag !== "Ask us" && <p className="w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-primary-strong">{island.tag}</p>}
                <AfricaQuoteButton to={airportLabel(island.airports[0])} formId={campaign.formId} srLabel={`flights to ${island.title}`} variant="solid" className="w-fit" />
              </div>
            </li>
          ))}
        </ul>
        <PhotoCredits items={credits} />
      </section>

      <section id="caribbean-routes" aria-labelledby="explorer-title" className="scroll-mt-24 bg-accent-soft/45 py-10 sm:py-14">
        <div className="container-site">
          <div className="mb-5 max-w-xl">
            <Palmtree aria-hidden className="mb-2 size-6 text-primary" />
            <h2 id="explorer-title" className="font-display text-3xl tracking-tight text-navy sm:text-4xl">Choose your Caribbean arrival</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{explorer.intro}</p>
          </div>
          <RouteExplorer destinationFirst destinationListLabel="Caribbean destinations" showOriginCodes={false} origins={explorer.origins.map(airportOption)} destinations={arrivalOptions} formId={campaign.formId} />
        </div>
      </section>

      <section aria-labelledby="why-title" className="container-site py-10 sm:py-14">
        <div className="rounded-3xl bg-navy-deep px-5 py-7 text-white sm:p-8">
          <h2 id="why-title" className="font-display text-3xl tracking-tight">Plan your flights with a UK travel team</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {campaign.why.map(({ title, text }, index) => {
              const Icon = whyIcons[index];
              return (
                <li key={title} className="border-t border-white/25 pt-4">
                  <Icon aria-hidden className="mb-2 size-5 text-lime" />
                  <h3 className="font-display text-lg">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/90">{text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {campaign.airlines && (
        <section aria-labelledby="airlines-title" className="bg-mist py-9 sm:py-12">
          <div className="container-site grid gap-5 lg:grid-cols-[1fr_1.7fr]">
            <div>
              <h2 id="airlines-title" className="font-display text-3xl leading-tight tracking-tight text-navy">{campaign.airlines.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{campaign.airlines.intro}</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {campaign.airlines.items.map(({ slug, line }) => {
                const airline = airlineGuides.find((item) => item.slug === slug);
                if (!airline) return null;
                const logo = airlineGuideLogo(airline);
                return (
                  <li key={slug}>
                    <Link href={airlineGuidePath(airline)} className="flex h-full items-start gap-3 rounded-2xl border border-line bg-white p-4 hover:border-primary/50">
                      {logo && <span className="grid h-10 w-14 shrink-0 place-items-center"><Image src={logo.src} alt="" width={logo.width} height={logo.height} sizes="3.5rem" className="h-auto max-h-8 w-auto max-w-full object-contain" /></span>}
                      <span className="min-w-0"><span className="block font-bold text-navy">{airline.name}</span><span className="mt-1 block text-sm text-muted">{line}</span></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="guide-title" className="container-site py-10 sm:py-14">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr] lg:gap-8">
          <div className="relative isolate flex min-h-52 items-end overflow-hidden rounded-3xl bg-navy-deep p-5 text-white sm:p-6">
            <Image src={explorePhotos["caribbean/stlucia"].src} alt={explorePhotos["caribbean/stlucia"].alt} fill sizes="(min-width: 1024px) 28rem, 100vw" className="-z-20 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep via-navy-deep/35 to-transparent" />
            <div>
              <p className="mb-1 text-xs font-semibold text-white">St Lucia</p>
              <h2 id="guide-title" className="font-display text-3xl leading-tight tracking-tight">{guide.title}</h2>
            </div>
          </div>
          <div className="divide-y divide-line rounded-2xl border border-line bg-white px-4">
            {guide.items.map(({ title, text, govuk }) => (
              <details key={title} name="caribbean-guide" className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 font-bold text-navy [&::-webkit-details-marker]:hidden">
                  {title} <ChevronDown aria-hidden className="size-4 shrink-0 text-primary group-open:rotate-180" />
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-muted">
                  {text}{govuk && <> <a href="https://www.gov.uk/foreign-travel-advice" className="font-bold text-primary underline underline-offset-2">GOV.UK foreign travel advice</a></>}
                </p>
              </details>
            ))}
          </div>
        </div>
        {campaign.crossLink && (
          <Link href={campaign.crossLink.href} className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-accent-soft/50 px-5 py-4 hover:border-primary/50">
            <span><span className="block font-display text-xl text-navy">{campaign.crossLink.title}</span><span className="text-sm text-muted">{campaign.crossLink.text}</span></span>
            <span className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary">{campaign.crossLink.label} <ArrowRight aria-hidden className="size-4" /></span>
          </Link>
        )}
      </section>

      <FaqSection
        id="caribbean-faqs-title"
        eyebrow="FAQs"
        title={campaign.faqTitle}
        faqs={campaign.faqs}
        group="caribbean-faqs"
        sectionId="faqs"
        asidePlacement="side"
        aside={
          <div className="rounded-2xl border border-line bg-white p-5">
            <Headset aria-hidden className="mb-3 size-6 text-primary" />
            <p className="font-display text-xl text-navy">Need help choosing a flight?</p>
            <CallLink label="Call our travel team" analyticsId={campaign.analyticsId} className="text-sm text-primary underline underline-offset-4" />
          </div>
        }
      />

      <section data-hide-sticky-cta aria-labelledby="final-title" className="container-site py-9 sm:py-12">
        <div className="relative isolate overflow-hidden rounded-3xl bg-navy-deep p-6 text-white sm:p-9">
          <Image src={final.image} alt="" fill sizes="(min-width: 1280px) 64rem, 100vw" className="-z-20 object-cover object-[50%_65%]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/92 via-navy-deep/75 via-65% to-navy-deep/45 sm:bg-gradient-to-r sm:from-navy-deep/92 sm:via-navy-deep/70 sm:to-transparent" />
          <h2 id="final-title" className="font-display text-3xl tracking-tight sm:text-4xl">{final.title}</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/95 sm:text-base">{final.text}</p>
          <a href={quoteHref} className={`mt-4 ${quoteClass}`}>Get my flight quote <ArrowRight aria-hidden className="size-4" /></a>
        </div>
      </section>

      <CountryStickyCta countryName="Caribbean" title={campaign.sticky} quoteHref={quoteHref} analyticsId={campaign.analyticsId} />
    </main>
  );
}
