import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Globe2, Heart, Palmtree, Plane, Sparkles } from "lucide-react";
import type { HeroPromoView } from "@/lib/hero-promo";
import { offerPath } from "@/lib/offer-slug";
import { cn } from "@/lib/utils";

const glass = "border border-white/25 bg-navy/55 text-white shadow-2xl shadow-black/25 backdrop-blur-xl";
const icons = { city: Building2, beach: Palmtree, heart: Heart, globe: Globe2 } as const;

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-lime/15 px-2.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-lime">
      <Sparkles aria-hidden className="size-3.5" />
      {children}
    </span>
  );
}

const ctaClass =
  "mt-4 flex min-h-11 items-center justify-center gap-2 rounded-full bg-lime px-4 text-sm font-bold text-navy transition-colors hover:bg-white";

/** One offer's content (no container). Fare: logo, codes, cities, badges, live "from" price. Quote: no price. */
function PromoItem({ promo }: { promo: HeroPromoView }) {
  if (promo.kind === "quote") {
    const Icon = icons[promo.icon];
    return (
      <>
        <div className="flex items-center justify-between gap-3">
          <Label>{promo.label}</Label>
          <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-lime ring-1 ring-white/15">
            <Icon className="size-4.5" />
          </span>
        </div>
        <p className="mt-4 font-display text-2xl leading-tight">{promo.title}</p>
        <p className="mt-1.5 text-sm leading-6 text-white/80">{promo.subtitle}</p>
        <div className="mt-auto border-t border-white/15 pt-4">
          <p className="text-xs text-white/70">Prices for your dates</p>
          <p className="font-display text-xl text-lime">Ask our team</p>
          <Link href={promo.cta.href} className={ctaClass}>
            {promo.cta.label}
            <span className="sr-only">: {promo.title}</span>
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </>
    );
  }
  const f = promo.fare;
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <Label>{promo.label}</Label>
        <span className="flex h-9 w-16 shrink-0 items-center justify-center rounded-xl bg-white px-1.5">
          {f.logo ? (
            <Image src={f.logo.src} alt={f.airline} width={f.logo.width} height={f.logo.height} sizes="4rem" loading="eager" className="h-auto max-h-6 w-auto max-w-full object-contain" />
          ) : (
            <span className="text-center text-[0.625rem] font-bold leading-tight text-navy">{f.airline}</span>
          )}
        </span>
      </div>
      <p className="mt-4 flex items-center gap-2.5 font-display text-3xl leading-none tracking-wide">
        {f.fromCode}
        <Plane aria-hidden className="size-5 fill-lime text-lime" />
        {f.toCode}
      </p>
      <p className="mt-1.5 text-sm text-white/85">
        {f.fromCity} to {f.toCity}
      </p>
      <ul className="mt-3 flex flex-wrap gap-1.5 text-xs font-semibold">
        {[f.stops, f.trip, f.cabin].map((b) => (
          <li key={b} className="rounded-full bg-white/12 px-2.5 py-1 ring-1 ring-white/15">
            {b}
          </li>
        ))}
      </ul>
      <div className="mt-auto border-t border-white/15 pt-4">
        <p className="text-xs text-white/70">Starting from</p>
        <p className="flex items-baseline gap-1.5">
          <span className="font-display text-4xl leading-tight tabular-nums">{f.price}</span>
          <span className="text-sm text-white/80">per person</span>
        </p>
        <Link href={offerPath(f)} className={ctaClass}>
          {promo.cta}
          <span className="sr-only">
            : {f.airline}, {f.fromCity} to {f.toCity}, from {f.price} per person
          </span>
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </>
  );
}

/**
 * The floating promo card (desktop, right of the hero copy). The glass container is STATIONARY; only its
 * content changes. All offers of the current slide share one grid cell (the card keeps the height of the
 * tallest, no jumps); the active one slides up and fades in. Inactive offers are inert + aria-hidden.
 * Timing is NOT handled here: HeroBanners passes the active offer index from its single ticker.
 * Progress bars at the bottom: the active one fills over `stepMs` (paused when the slider is paused), and each
 * bar is a button to show that offer.
 */
export function HeroPromoCard({
  slideId,
  promos,
  active,
  rotating,
  stepMs,
  onSelect,
  className,
}: {
  slideId: string;
  promos: HeroPromoView[];
  active: number;
  rotating: boolean;
  stepMs: number;
  onSelect: (i: number) => void;
  className?: string;
}) {
  return (
    <div className={cn("relative w-72 rounded-[1.75rem] p-5", glass, className)} aria-roledescription="carousel" aria-label="Featured offers">
      <div className="grid">
        {promos.map((p, i) => {
          const on = i === active;
          return (
            <div
              key={`${slideId}-${i}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`Offer ${i + 1} of ${promos.length}`}
              aria-hidden={!on}
              inert={!on}
              className={cn(
                "col-start-1 row-start-1 flex flex-col",
                // Outgoing: quick fade (150 ms). Incoming: .promo-in starts after it (globals.css), so they never overlap.
                on ? "promo-in" : "pointer-events-none opacity-0 transition-opacity duration-150",
              )}
            >
              <PromoItem promo={p} />
            </div>
          );
        })}
      </div>

      {promos.length > 1 && (
        <div className="mt-4 flex items-center gap-1.5">
          {promos.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onSelect(i)}
              aria-label={`Show offer ${i + 1} of ${promos.length}`}
              aria-current={i === active ? "true" : undefined}
              className="group flex h-6 flex-1 items-center"
            >
              <span className="relative block h-1 w-full overflow-hidden rounded-full bg-white/20 group-hover:bg-white/35">
                {i < active && <span className="absolute inset-0 rounded-full bg-white/70" />}
                {i === active && (
                  <span
                    key={`${slideId}-${active}`}
                    className="promo-progress absolute inset-0 rounded-full bg-lime"
                    style={{ animationDuration: `${stepMs}ms`, animationPlayState: rotating ? "running" : "paused" }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Phones/tablets: the same offers as one compact glass row under the hero copy (same active index). */
export function HeroPromoRow({ promos, active, className }: { promos: HeroPromoView[]; active: number; className?: string }) {
  return (
    <div className={cn("grid grid-cols-1 max-w-sm", className)}>
      {promos.map((p, i) => {
        const on = i === active;
        const href = p.kind === "fare" ? offerPath(p.fare) : p.cta.href;
        return (
          <Link
            key={i}
            href={href}
            aria-hidden={!on}
            tabIndex={on ? undefined : -1}
            className={cn(
              "group col-start-1 row-start-1 flex items-center gap-3 rounded-2xl px-4 py-2.5",
              glass,
              on ? "promo-in" : "pointer-events-none opacity-0 transition-opacity duration-150",
            )}
          >
            <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lime/15 text-lime">
              <Sparkles className="size-4" />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-xs text-white/75">
                {p.label}
                {p.kind === "fare" && ` · ${p.fare.fromCode} → ${p.fare.toCode}`}
              </span>
              {p.kind === "fare" ? (
                <span className="block text-sm font-bold">
                  From <span className="text-lime">{p.fare.price}</span> per person
                </span>
              ) : (
                <span className="block text-sm font-bold">{p.title}</span>
              )}
            </span>
            <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        );
      })}
    </div>
  );
}
