"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Plane, Tag } from "lucide-react";
import type { HeroBanner } from "@/data/home";
import { formatGBP } from "@/lib/format";
import { cn } from "@/lib/utils";

const INTERVAL = 2000;

/**
 * Homepage promotional banner slider (4 Dec 2026, replaces the hero video). Slides come from
 * `heroBanners` in src/data/home.ts.
 * - Crossfade (CSS opacity), slow zoom on the active photo (.banner-zoom), text fades up on change
 *   (.hero-in). Transform/opacity only; none of it for prefers-reduced-motion.
 * - Auto-advances every 2 s (client, 4 Dec 2026), loops; pauses on hover, keyboard focus and hidden tab. The pause/play button
 *   is the user's choice (WCAG 2.2.2); reduced-motion visitors start paused.
 * - Arrows, dots, swipe on touch. Inactive slides are `inert` + aria-hidden; the live region speaks only
 *   when not auto-rotating.
 * - The first slide renders on the server and is the LCP image (eager, high priority); the other photos
 *   attach after the page `load` event, so they never compete with it.
 * - Static `title` (the page H1) sits above the slides so it never rotates; slide headlines are H2s.
 * The enquiry form is NOT inside this component, so a slide change can never reset it.
 */
export default function HeroBanners({ banners, title }: { banners: HeroBanner[]; title: React.ReactNode }) {
  const count = banners.length;
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [changed, setChanged] = useState(false);
  const [playChoice, setPlayChoice] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [loadAll, setLoadAll] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const playing = playChoice ?? !reduce;
  const rotating = playing && !hovered && !focused && !tabHidden && count > 1;

  const go = useCallback(
    (to: number) => {
      setIndex((cur) => {
        const next = ((to % count) + count) % count;
        if (next !== cur) setPrev(cur);
        return next;
      });
      setChanged(true);
      setLoadAll(true);
    },
    [count],
  );

  // Auto-advance; restarts after every change (manual or automatic).
  useEffect(() => {
    if (!rotating) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [rotating, index, go]);

  // Other slide photos only after the page has loaded (the first photo is the LCP).
  useEffect(() => {
    const attach = () => window.setTimeout(() => setLoadAll(true), 300);
    if (document.readyState === "complete") {
      const t = attach();
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", attach, { once: true });
    return () => window.removeEventListener("load", attach);
  }, []);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) go(index + (dx < 0 ? 1 : -1));
  };

  const delay = (ms: number): CSSProperties | undefined => (changed ? { animationDelay: `${ms}ms` } : undefined);
  const enter = changed ? "hero-in" : undefined;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured holidays and flights"
      className="relative isolate overflow-hidden bg-navy pb-14 text-white sm:pb-24 lg:pb-32"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Photos: stacked, crossfaded. Only the visible photo has alt text. */}
      <div className="absolute inset-0 -z-20">
        {banners.map((b, i) => {
          const active = i === index;
          const show = i === 0 || loadAll || active;
          return (
            <div
              key={b.id}
              className={cn(
                "absolute inset-0 overflow-hidden transition-opacity duration-700 ease-out motion-reduce:duration-300",
                active ? "opacity-100" : "opacity-0",
              )}
            >
              {show && <BannerPhoto banner={b} first={i === 0} alt={active ? b.image.alt : ""} zoom={active || i === prev} />}
            </div>
          );
        })}
      </div>
      {/* Readability without dulling the photo: navy only behind the copy (left / top on phones), light elsewhere. */}
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/45 via-navy/15 to-transparent sm:bg-gradient-to-r sm:from-navy/50 sm:via-navy/10 sm:to-transparent" />
      <span aria-hidden className="absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-navy/20 to-transparent" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-16 bg-gradient-to-b from-transparent to-white/90 sm:h-28" />

      <div className="relative">
        <div className="container-site pt-6 sm:pt-8 lg:pt-10">
          {title}

          {/* Slides share one grid cell, so the banner is as tall as the tallest slide (no layout shift). */}
          <div className="mt-5 grid sm:mt-6 lg:min-h-[19rem]" aria-live={rotating ? "off" : "polite"}>
            {banners.map((b, i) => {
              const active = i === index;
              const price = b.offer?.verified && b.offer.priceGBP != null ? b.offer.priceGBP : null;
              return (
                <div
                  key={b.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${count}`}
                  aria-hidden={!active}
                  inert={!active}
                  className={cn(
                    "col-start-1 row-start-1 flex flex-col gap-6 transition-opacity duration-500 motion-reduce:duration-200 lg:flex-row lg:items-start lg:justify-between",
                    active ? "opacity-100" : "pointer-events-none opacity-0",
                  )}
                >
                  <div className="max-w-3xl sm:px-10 lg:px-12">
                    <p
                      className={cn(
                        active && enter,
                        "inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/15 px-4 py-1.5 text-sm font-semibold shadow-sm backdrop-blur-md sm:text-base",
                      )}
                    >
                      <Plane aria-hidden className="size-4 fill-white" />
                      {b.label}
                    </p>
                    <h2
                      style={active ? delay(80) : undefined}
                      className={cn(
                        active && enter,
                        "mt-4 font-sans text-4xl font-extrabold leading-[1.05] tracking-tight [text-shadow:0_2px_18px_rgba(0,0,0,0.35)] sm:text-6xl lg:text-7xl",
                      )}
                    >
                      {b.headline}{" "}
                      <span className="relative block w-fit italic text-lime">
                        {b.highlight}
                        <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-2 left-1 h-2.5 w-[95%] text-lime sm:-bottom-3 sm:h-3">
                          <path d="M2 9 C 60 2, 140 1, 198 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                        </svg>
                      </span>
                    </h2>
                    <p
                      style={active ? delay(180) : undefined}
                      className={cn(
                        active && enter,
                        "mt-5 max-w-md text-base leading-7 text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.5)] sm:mt-6 sm:text-lg",
                      )}
                    >
                      {b.description}
                    </p>
                    <div style={active ? delay(260) : undefined} className={cn(active && enter, "mt-6 flex flex-wrap items-center gap-3")}>
                      <Link
                        href={b.cta.href}
                        className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 text-base font-bold text-navy shadow-lg shadow-black/20 transition-colors hover:bg-white"
                      >
                        {b.cta.label}
                        <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                      </Link>
                      {/* Phones/tablets: compact price line, only for a verified price (the card sits top-right on desktop). */}
                      {b.offer && price != null && (
                        <p className="rounded-full bg-navy/45 px-4 py-2 text-sm font-semibold backdrop-blur-md lg:hidden">
                          {b.offer.label} from <span className="text-lime">{formatGBP(price)} pp</span>{" "}
                          <span className="font-normal text-white/80">(indicative)</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {b.offer && (
                    <div
                      style={active ? delay(220) : undefined}
                      className={cn(
                        active && enter,
                        "hidden shrink-0 rounded-3xl border border-white/50 bg-navy/45 px-6 py-4 shadow-xl shadow-black/15 backdrop-blur-md lg:mr-12 lg:mt-4 lg:flex lg:items-center lg:gap-4",
                      )}
                    >
                      <span aria-hidden className="flex size-10 items-center justify-center rounded-full border-2 border-lime/80 text-lime">
                        <Tag className="size-5" />
                      </span>
                      <div>
                        <p className="max-w-40 text-sm font-semibold leading-5">
                          {b.offer.label}
                          {price != null && " from"}
                        </p>
                        {price != null ? (
                          <>
                            <p className="font-sans text-5xl font-extrabold leading-tight tracking-tight">
                              {formatGBP(price)}
                              <span className="ml-1 text-xl font-bold">pp</span>
                            </p>
                            <p className="text-xs text-white/85">Indicative fare, per person</p>
                          </>
                        ) : (
                          <p className="mt-1 text-lg font-bold text-lime">Ask for today&apos;s price</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Dots + pause, above the enquiry card. */}
          {count > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3 sm:mt-10">
              <div className="flex items-center gap-1">
                {banners.map((b, i) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show slide ${i + 1}: ${b.headline} ${b.highlight}`}
                    aria-current={i === index ? "true" : undefined}
                    className="group flex size-6 items-center justify-center rounded-full"
                  >
                    <span
                      className={cn(
                        "block h-2 rounded-full transition-all duration-300 motion-reduce:transition-none",
                        i === index ? "w-6 bg-white" : "w-2 bg-white/55 group-hover:bg-white/85",
                      )}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPlayChoice(!playing)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="flex size-8 items-center justify-center rounded-full border border-white/50 bg-navy/35 backdrop-blur-md transition-colors hover:bg-navy/60"
              >
                {playing ? <Pause aria-hidden className="size-3.5 fill-white" /> : <Play aria-hidden className="size-3.5 fill-white" />}
              </button>
            </div>
          )}
        </div>

        {/* Arrows: vertically centred on the banner copy, at the banner edges (hidden on phones: swipe). */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-navy/35 backdrop-blur-md transition-colors hover:bg-navy/60 sm:flex xl:left-6"
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-navy/35 backdrop-blur-md transition-colors hover:bg-navy/60 sm:flex xl:right-6"
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/** Art-directed photo: portrait crop on phones, wide banner from 40rem. */
function BannerPhoto({ banner, first, alt, zoom }: { banner: HeroBanner; first: boolean; alt: string; zoom: boolean }) {
  const { desktop, mobile, position } = banner.image;
  const common = { alt: "", sizes: "100vw", quality: 75 };
  const {
    props: { srcSet: wide },
  } = getImageProps({ ...common, ...desktop });
  const {
    props: { srcSet: tall, ...rest },
  } = getImageProps({ ...common, ...mobile, loading: first ? "eager" : "lazy", fetchPriority: first ? "high" : "auto" });

  return (
    <picture>
      <source media="(min-width: 40rem)" srcSet={wide} sizes="100vw" />
      {/* Art direction via getImageProps (Next docs). */}
      <img
        {...rest}
        srcSet={tall}
        alt={alt}
        style={{ objectPosition: position }}
        className={cn("absolute inset-0 size-full object-cover", zoom && "banner-zoom")}
      />
    </picture>
  );
}
