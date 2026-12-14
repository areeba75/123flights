"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { holidayStyles, type HolidayStyle } from "@/data/holidays";
import { planHoliday } from "@/lib/holiday-prefill";
import { cn } from "@/lib/utils";

/**
 * "Find your perfect holiday style": a visual selector (not a card grid). A radio group of styles on
 * the left; a large photo preview on the right that cross-fades to the chosen style (opacity only,
 * none for reduced motion). "Plan this holiday" passes the chosen style into the holiday form
 * (planHoliday) and keeps everything else the customer typed.
 */
// Styles carry icon components, so they are imported here (client) rather than passed from a server page.
export default function HolidayStyles({ styles = holidayStyles }: { styles?: HolidayStyle[] }) {
  const uid = useId();
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const current = styles[active];

  const onKey = (e: KeyboardEvent) => {
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + styles.length) % styles.length;
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <section aria-labelledby="holiday-styles-title" className="relative isolate overflow-hidden bg-gradient-to-b from-mist via-accent-soft/40 to-white py-14 sm:py-20">
      <span aria-hidden className="absolute -right-24 top-10 -z-10 size-80 rounded-full bg-accent-soft blur-3xl" />
      <div className="container-site grid items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            <span aria-hidden className="h-0.5 w-6 rounded-full bg-gradient-to-r from-primary to-green" />
            Holiday styles
          </p>
          <h2 id="holiday-styles-title" className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl lg:text-5xl">
            Travel your way.
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-muted">Choose what matters most and we&apos;ll shape the trip around it.</p>

          <div
            role="radiogroup"
            aria-label="Holiday style"
            onKeyDown={onKey}
            className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2"
          >
            {styles.map((s, i) => {
              const on = i === active;
              const Icon = s.icon;
              return (
                <button
                  key={s.key}
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-controls={`${uid}-preview`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex min-h-14 items-center gap-3 rounded-2xl border px-3 text-left text-sm font-semibold transition-[background-color,border-color,box-shadow] duration-200",
                    on
                      ? "border-primary bg-white text-navy shadow-lg shadow-primary/15 ring-2 ring-primary/20"
                      : "border-transparent bg-white/60 text-navy hover:border-line hover:bg-white",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                      on ? "bg-primary text-white" : "bg-accent-soft text-primary",
                    )}
                  >
                    <Icon aria-hidden className="size-[1.125rem]" />
                  </span>
                  <span className="min-w-0 leading-tight">{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Preview */}
        <div id={`${uid}-preview`} className="relative min-w-0">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-navy shadow-2xl shadow-navy/20 sm:aspect-[16/11]">
            {styles.map((s, i) => (
              <Image
                key={s.key}
                src={s.image}
                alt={i === active ? s.alt : ""}
                aria-hidden={i !== active}
                fill
                sizes="(min-width: 1024px) 36rem, 100vw"
                className={cn(
                  "object-cover transition-opacity duration-500 motion-reduce:transition-none",
                  i === active ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/30 to-transparent to-85%" />

            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                <Sparkles aria-hidden className="size-3.5 text-accent" /> Popular ideas: {current.ideas.join(" · ")}
              </p>
              <p className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{current.label}</p>
              <p className="mt-2 max-w-md text-sm leading-6 text-white/85 sm:text-base">{current.line}</p>
              <button
                type="button"
                onClick={() => planHoliday({ holidayStyle: current.label })}
                className="group mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-primary-strong"
              >
                <Check aria-hidden className="size-4" /> Plan this holiday
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
