"use client";

import Image from "next/image";
import { useEffect, useState, type FocusEvent } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { MapPin, Pause, Play, Plane } from "lucide-react";
import { defaultHeroImage, type HeroSlide } from "@/data/home";
import { cn } from "@/lib/utils";

// Each slide drifts from a different corner, so slides that share a photo still feel distinct.
const origins = ["50% 50%", "20% 30%", "80% 70%", "60% 20%", "30% 80%"];

/**
 * Auto-swiping hero background (crossfade + slow zoom, transform/opacity only).
 * - Server-rendered children (H1, search) are static and visible on first paint (LCP).
 * - Only the first photo is preloaded; the rest mount after load.
 * - Pauses on hover, while anything inside has focus, when the tab is hidden, via the pause
 *   button (WCAG 2.2.2), and never auto-plays for prefers-reduced-motion.
 */
export default function HeroSlideshow({
  slides,
  origin = "LHR",
  interval = 6500,
  showRoute = true,
  controls = "top",
  labelledBy,
  contentClassName,
  children,
}: {
  slides: HeroSlide[];
  origin?: string;
  interval?: number;
  /** Giant "LHR → LOS" codes that change with each slide. */
  showRoute?: boolean;
  /** Where the caption + dots row sits relative to the content. */
  controls?: "top" | "bottom";
  labelledBy?: string;
  contentClassName?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [loadRest, setLoadRest] = useState(false);
  const autoplay = slides.length > 1 && !reduce && !userPaused && !hovering && !focused;
  const slide = slides[active];

  // Mount the other photos once the page has settled, so they never compete with the LCP image.
  useEffect(() => {
    const t = setTimeout(() => setLoadRest(true), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => {
      if (document.visibilityState === "visible") setActive((i) => (i + 1) % slides.length);
    }, interval);
    return () => clearInterval(t);
  }, [autoplay, interval, slides.length]);

  const onBlur = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
  };

  // Slide caption + dots + pause.
  const controlsRow = (
  <div className="mb-2 flex items-center justify-between gap-3 text-sm">
    <p aria-hidden className="flex min-w-0 items-center gap-1.5 text-white/85">
      <MapPin size={14} className="shrink-0 text-accent" />
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={slide.code}
          className="truncate"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
        >
          {slide.city}, {slide.country}
        </m.span>
      </AnimatePresence>
    </p>
    {slides.length > 1 && (
      <div className="flex shrink-0 items-center" role="group" aria-label="Background photos">
        {slides.map((s, i) => (
          <button
            key={s.code}
            type="button"
            aria-label={`Show ${s.city}`}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className="flex h-11 w-7 items-center justify-center"
          >
            <span
              className={cn(
                "block h-1.5 w-5 origin-center rounded-full transition-transform duration-300",
                i === active ? "scale-x-100 bg-accent" : "scale-x-[0.3] bg-white/60",
              )}
            />
          </button>
        ))}
        {!reduce && (
          <button
            type="button"
            aria-label={userPaused ? "Play background slideshow" : "Pause background slideshow"}
            onClick={() => setUserPaused((p) => !p)}
            className="ml-1 flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10"
          >
            {userPaused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
          </button>
        )}
      </div>
    )}
  </div>
  );

  return (
    <section
      aria-labelledby={labelledBy}
      className="relative isolate overflow-hidden bg-navy text-white"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={onBlur}
    >
      {/* Photo layers */}
      <div aria-hidden className="absolute inset-0 -z-20">
        {slides.map((s, i) => {
          if (i > 0 && !loadRest) return null;
          const isActive = i === active;
          return (
            <m.div
              key={s.code}
              className="absolute inset-0"
              style={{ transformOrigin: origins[i % origins.length] }}
              initial={i === 0 ? { opacity: 1, scale: 1.08 } : { opacity: 0, scale: 1.08 }}
              animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 1.08 }}
              transition={{
                opacity: { duration: 1.2, ease: "easeInOut" },
                scale: { duration: isActive ? interval / 1000 + 1.5 : 1.2, ease: "linear" },
              }}
            >
              <Image
                src={s.image ?? defaultHeroImage}
                alt=""
                fill
                sizes="100vw"
                preload={i === 0}
                fetchPriority={i === 0 ? "high" : "low"}
                className="object-cover"
              />
            </m.div>
          );
        })}
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/80 via-navy/50 to-navy/90" />

      <div className={contentClassName}>
        {controls === "top" && controlsRow}

        {showRoute && (
          <div aria-hidden className="mb-4 flex items-center gap-3 font-display text-5xl leading-none sm:mb-6 sm:text-7xl lg:text-8xl">
            <span>{origin}</span>
            <span className="relative flex h-6 flex-1 items-center overflow-hidden">
              <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/50" />
              <span className="route-fly absolute inset-0 flex items-center">
                <Plane className="h-5 w-5 text-accent sm:h-7 sm:w-7" />
              </span>
            </span>
            <span className="relative inline-flex overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={slide.code}
                  className="inline-block"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  {slide.code}
                </m.span>
              </AnimatePresence>
            </span>
          </div>
        )}

        {children}
        {controls === "bottom" && <div className="mt-6">{controlsRow}</div>}
      </div>
    </section>
  );
}
