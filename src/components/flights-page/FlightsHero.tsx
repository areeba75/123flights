import PageHeading from "@/components/layout/PageHeading";
import FlightHeroImage from "@/components/flights/FlightHeroImage";
import Link from "next/link";
import { ArrowDown, ArrowRight, BadgeCheck, CalendarRange, ChevronRight, Globe2, Headset, Phone, Plane, Tag } from "lucide-react";
import { siteConfig } from "@/config/site";
import HeroQuoteCard from "./HeroQuoteCard";

const pills = [
  { icon: Plane, title: "Airlines we compare", body: "Emirates, Qatar, BA & more" },
  { icon: Tag, title: "Fares from", body: "Confirmed for your dates" },
  { icon: CalendarRange, title: "Flexible travel", body: "Return, one-way, multi-city" },
];

/**
 * Flights page hero: full-bleed destination photo, headline (left) + quick facts (right), the quote
 * card underneath at full width with the horizontal enquiry form (as on the homepage), and a white
 * facts strip along the bottom edge.
 * H1 and form are static server-rendered content, visible on first paint (LCP-safe).
 * Facts only: no ratings, review counts or ATOL/ABTA/IATA badges until verified (CLAUDE.md rule 4).
 */
export default function FlightsHero() {
  const { phone, phoneIntl, phoneLabel } = siteConfig.contact;
  const facts = [
    { icon: Headset, title: "Real UK travel agents", body: "Our team is in London" },
    { icon: BadgeCheck, title: "Free quotes", body: "No obligation to book" },
    { icon: Globe2, title: "Every country", body: "Africa is our focus" },
    { icon: Phone, title: phone, body: phoneLabel, href: `tel:${phoneIntl}` },
  ];

  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-navy text-white">
      <FlightHeroImage
        src="/images/destinations/cape-town.jpg"
        alt=""
        sizes="100vw"
        className="-z-20 object-cover object-[65%_50%]"
      />
      {/* Navy wash: strong behind the text on the left, lighter where the photo shows on the right. */}
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/80 via-navy-deep/65 via-44% to-transparent lg:bg-gradient-to-r lg:from-navy-deep/85 lg:via-navy-deep/55 lg:to-transparent" />

      <div className="container-site pt-5">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-sm text-white/70">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="font-semibold text-white">
              Flights
            </li>
          </ol>
        </nav>

        <div className="grid gap-8 pb-12 pt-4 lg:pb-16 lg:pt-6">
          <div className="grid min-w-0 items-end gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
            <div className="min-w-0">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-accent">Flights from the UK</p>
              <PageHeading id="page-title" className="mt-4 font-display leading-[0.95]">
                <span className="block text-4xl sm:text-5xl lg:text-6xl">Flights to</span>
                <span className="relative mt-1 inline-block pb-4 pr-10 text-[2.6rem] sm:whitespace-nowrap sm:pr-12 text-white sm:text-6xl lg:text-7xl">
                  Africa <span className="text-accent">&amp;</span> beyond
                  <Plane aria-hidden className="absolute right-0 top-0 size-9 -rotate-12 fill-white text-white sm:size-11" />
                  {/* Route line under the headline (the site's "journey" motif), not a swoosh. */}
                  <svg aria-hidden viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-3 w-4/5">
                    <path
                      d="M2 12 Q150 -4 298 8"
                      fill="none"
                      stroke="var(--color-accent)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="1 9"
                    />
                  </svg>
                </span>
              </PageHeading>
              <p className="mt-6 max-w-lg text-base leading-7 text-white/90 sm:text-lg">
                Compare starting-from fares from the UK, then let a real travel agent confirm the best option for your dates.
              </p>
            </div>

            <div className="min-w-0">
              <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {pills.map(({ icon: Icon, title, body }) => (
                  <li
                    key={title}
                    className="flex items-center gap-3 rounded-2xl border border-white/20 bg-navy-deep/75 px-3.5 py-3 backdrop-blur-md"
                  >
                    <Icon aria-hidden className="size-5 shrink-0 text-accent" />
                    <p className="text-sm leading-tight">
                      <span className="block font-bold">{title}</span>
                      <span className="text-xs text-white/90">{body}</span>
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="#flights-quote"
                  className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-7 text-base font-bold text-white shadow-lg shadow-primary/30 transition-colors hover:bg-primary-strong lg:hidden"
                >
                  Get a flight quote <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a href="#all-fares" className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-navy-deep/75 pr-4 text-left">
                  <span className="flex size-10 items-center justify-center rounded-full bg-white text-navy transition-transform group-hover:scale-105">
                    <ArrowDown aria-hidden className="size-5" />
                  </span>
                  <span className="text-sm leading-tight">
                    <span className="block font-bold">Browse all fares</span>
                    <span className="text-white/90">Filter by region and stops</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div id="flights-quote" className="min-w-0 scroll-mt-24">
            <HeroQuoteCard />
          </div>
        </div>
      </div>

      {/* Facts strip along the bottom edge (white, joins the page below). */}
      <div className="container-site">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-5 rounded-t-3xl bg-white px-5 py-5 text-navy sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-line lg:gap-0">
          {facts.map(({ icon: Icon, title, body, href }) => {
            const inner = (
              <>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-primary">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block font-bold">{title}</span>
                  <span className="text-muted">{body}</span>
                </span>
              </>
            );
            return (
              <li key={body} className="lg:px-6 lg:first:pl-0 lg:last:pr-0">
                {href ? (
                  <a href={href} className="flex min-h-11 items-center gap-3 hover:text-primary">
                    {inner}
                  </a>
                ) : (
                  <p className="flex items-center gap-3">{inner}</p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
