import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Phone, Plane } from "lucide-react";
import { CountryFlag } from "@/components/destinations/CountryCard";
import { siteConfig } from "@/config/site";
import type { Airport } from "@/data/airports";
import type { Country } from "@/data/countries";
import { worldwideImage } from "@/data/home";
import type { ExplorePhoto } from "@/data/country-explore";
import { formatGBP } from "@/lib/format";

/**
 * Hero for the country pages: the FLIGHT journey (/flights-to/[slug], default) and the HOLIDAY journey
 * (/holidays/destinations/[slug], variant="holiday": own breadcrumb, H1, CTA, no route card or fare). Server component, CSS-only motion (globals.css
 * "Country page hero"):
 * - Photo: slow cinematic drift on tablet/desktop, a single gentle settle on phones, none for reduced
 *   motion. Slight contrast/colour lift; a left-weighted navy gradient keeps text readable without dulling it.
 * - Copy enters in sequence (label → H1 → intro → fare → CTAs). The H1 rises with transform only, so it
 *   is visible on first paint (LCP rule in CLAUDE.md).
 * - Desktop: a glass "route card" in the site's airport-code style (UK ✈ NBO) whose dotted flight path
 *   draws in once. Built only from the page's own data (main airport, other airports); the fare stays in the pill.
 * The overlapping quick-facts panel below the hero relies on the bottom padding kept here.
 */
export default function CountryHero({
  country,
  isAfrica,
  airports,
  fromPrice,
  quoteHref,
  places,
  variant = "flights",
  ctaLabel = "Get a flight quote",
  intro,
}: {
  country: Country;
  isAfrica: boolean;
  airports: Airport[];
  fromPrice?: number;
  quoteHref: string;
  /** Top places (country-explore.ts): shown as a small photo row under the route card, linking to #explore. */
  places?: { name: string; photo: ExplorePhoto }[];
  variant?: "flights" | "holiday";
  ctaLabel?: string;
  /** Replaces the country's flight intro (holiday pages use their own). */
  intro?: string;
}) {
  const holiday = variant === "holiday";
  const { phone, phoneIntl } = siteConfig.contact;
  const [main, ...others] = airports;
  const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

  return (
    <section data-country-hero aria-labelledby="country-hero-title" className="relative isolate overflow-hidden bg-navy pb-24 pt-6 text-white sm:pb-28 lg:pb-36">
      {/* Photo with cinematic motion (decorative motion only; alt text describes the place). */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src={country.image ?? worldwideImage}
          alt={country.image ? (country.imageAlt ?? "") : ""}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-photo object-cover contrast-[1.06] saturate-[1.15] will-change-transform"
        />
      </div>
      {/* Readability: strong on the left behind the copy, clear on the right; soft vignette top and bottom. */}
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/60 from-5% via-navy/25 via-45% to-transparent to-70% max-lg:from-navy/55 max-lg:from-0% max-lg:via-50% max-lg:to-100% max-lg:via-navy/30 max-lg:to-navy/10" />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/40 via-transparent to-navy/15" />
      <span aria-hidden className="absolute -left-32 top-1/3 -z-10 size-96 rounded-full bg-primary/15 blur-3xl" />

      <div className="container-site">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-white/75">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Home</Link>
            </li>
            <li aria-hidden><ChevronRight className="size-3.5 text-white/50" /></li>
            <li>
              {holiday ? (
                <Link href="/holidays" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Holidays &amp; Destinations</Link>
              ) : (
                <Link href="/flights" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Flights</Link>
              )}
            </li>
            <li aria-hidden><ChevronRight className="size-3.5 text-white/50" /></li>
            <li aria-current="page" className="font-semibold text-white">{holiday ? `${country.name} holidays` : `Flights to ${country.name}`}</li>
          </ol>
        </nav>

        <div className="mt-8 grid items-center gap-10 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
          <div className="max-w-2xl">
            <p className="hero-in inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-navy/60 py-1.5 pl-1.5 pr-4 text-xs font-bold uppercase tracking-[0.16em] text-accent backdrop-blur-md">
              <CountryFlag iso={country.iso} className="size-6 rounded-full ring-2 ring-white/80" />
              {holiday ? (isAfrica ? "Holidays in Africa" : "Holidays worldwide") : isAfrica ? "Flights to Africa" : "Flights worldwide"}
            </p>

            <h1
              id="country-hero-title"
              style={delay(80)}
              className="hero-rise mt-5 text-balance font-display text-4xl leading-[1.02] tracking-tight [text-shadow:0_2px_20px_rgba(0,0,0,0.55)] sm:text-6xl lg:text-7xl"
            >
              {holiday ? (
                <>
                  <span className="underline decoration-accent decoration-[0.08em] underline-offset-[0.14em]">{country.name}</span> holidays
                </>
              ) : (
                <>
                  Flights to{" "}
                  {/* White + cyan underline: readable on any photo now the overlay is light (4 Dec 2026). */}
                  <span className="underline decoration-accent decoration-[0.08em] underline-offset-[0.14em]">{country.name}</span> from the UK
                </>
              )}
            </h1>
            <span aria-hidden style={delay(200)} className="hero-in mt-5 block h-1 w-16 rounded-full bg-gradient-to-r from-accent to-green" />

            <p style={delay(260)} className="hero-in mt-5 max-w-xl text-base leading-7 text-white/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.65)] sm:text-lg sm:leading-8">
              {intro ?? country.intro}
            </p>

            {!holiday && fromPrice != null && (
              <p style={delay(360)} className="hero-in mt-6 inline-flex flex-wrap items-baseline gap-x-2 rounded-2xl border border-white/15 bg-navy/50 px-4 py-2.5 text-sm backdrop-blur-md">
                <span className="text-white/80">Flights from</span>
                <span className="font-display text-2xl tabular-nums">{formatGBP(fromPrice)}</span>
                <span className="text-white/80">per person</span>
              </p>
            )}

            <div style={delay(440)} className="hero-in mt-7 flex flex-wrap gap-3">
              <Link
                href={quoteHref}
                className="group inline-flex min-h-13 items-center gap-2.5 rounded-full bg-primary px-7 text-base font-bold text-white shadow-lg shadow-primary/40 ring-1 ring-white/20 transition-colors hover:bg-primary-strong"
              >
                {ctaLabel}
                <span className="flex size-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">
                  <ArrowRight aria-hidden className="size-4" />
                </span>
              </Link>
              <a
                href={`tel:${phoneIntl}`}
                className="inline-flex min-h-13 items-center gap-2.5 rounded-full border border-white/35 bg-navy/40 px-6 text-base font-bold text-white backdrop-blur-md transition-colors hover:border-white hover:bg-white/20"
              >
                <Phone aria-hidden className="size-4 text-accent" /> {phone}
              </a>
            </div>
          </div>

          <div className="hidden lg:block">
          {/* Route card (desktop): the site's airport-code style, from this page's own airport data. */}
          {main && !holiday && (
            <div aria-hidden style={delay(300)} className="hero-in rounded-3xl border border-white/20 bg-navy/35 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl lg:block">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">Your route</p>
              <div className="mt-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-5xl leading-none">UK</p>
                  <p className="mt-2 text-sm text-white/75">United Kingdom</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-5xl leading-none text-accent">{main.code}</p>
                  <p className="mt-2 text-sm text-white/75">{main.city}</p>
                </div>
              </div>
              {/* Dotted flight path that draws in once (mask reveals the dots). */}
              <div className="relative mt-4 h-14">
                <svg viewBox="0 0 300 56" fill="none" className="absolute inset-0 size-full overflow-visible">
                  <defs>
                    <mask id="country-hero-path">
                      <path d="M6 48 C 90 -6, 210 -6, 294 48" pathLength={1} stroke="white" strokeWidth="6" className="hero-draw-mask" />
                    </mask>
                  </defs>
                  <path
                    d="M6 48 C 90 -6, 210 -6, 294 48"
                    pathLength={1}
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    mask="url(#country-hero-path)"
                    className="hero-draw text-white/70"
                  />
                  <circle cx="6" cy="48" r="4" className="fill-white" />
                  <circle cx="294" cy="48" r="4" className="fill-accent" />
                </svg>
                <span style={delay(1900)} className="hero-in absolute left-1/2 top-0 flex size-9 -translate-x-1/2 -translate-y-1/3 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/40">
                  <Plane className="size-4 rotate-45 fill-white" />
                </span>
              </div>
              {others.length > 0 && (
                <p className="mt-4 border-t border-white/15 pt-4 text-sm text-white/75">
                  Also: {others.map((a) => `${a.city} (${a.code})`).join(" · ")}
                </p>
              )}
            </div>
          )}

          {/* Top places: a row of small photos that invites people down the page (desktop). */}
          {places && places.length > 0 && (
            <a
              href="#explore"
              style={delay(520)}
              className="hero-in group mt-4 flex items-center gap-4 rounded-2xl border border-white/20 bg-navy/35 p-3 pr-5 backdrop-blur-xl transition-colors hover:bg-navy/50"
            >
              <span className="flex -space-x-3">
                {places.slice(0, 4).map((p) => (
                  <span key={p.name} className="relative size-11 overflow-hidden rounded-full ring-2 ring-white/90">
                    <Image src={p.photo.src} alt="" fill sizes="2.75rem" className="object-cover" />
                  </span>
                ))}
              </span>
              <span className="min-w-0 flex-1 text-sm leading-tight">
                <span className="block font-bold">Top places to explore</span>
                <span className="block truncate text-white/75">{places.map((p) => p.name).slice(0, 2).join(", ")} and more</span>
              </span>
              <ArrowRight aria-hidden className="size-4 rotate-90 transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none" />
            </a>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
