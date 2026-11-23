"use client";

import { useState } from "react";
import { ArrowRight, CalendarRange, Check, PlaneTakeoff, Waypoints } from "lucide-react";
import { cn } from "@/lib/utils";
import { openQuoteDialog } from "./OpenQuoteButton";

type Key = "dates" | "airports" | "stops";

/**
 * "Flexible travel plans?": three toggle cards (what the customer is flexible on) and one CTA that
 * opens this flight's enquiry dialog with those choices pre-filled (flexible dates ticked; airports
 * / stops noted in "Special requirements"). Same form, validation and /api/enquiry.
 */
export default function FlexibleOptions({ otherAirports }: { otherAirports: string[] }) {
  const [picked, setPicked] = useState<Set<Key>>(new Set());
  const toggle = (k: Key) =>
    setPicked((s) => {
      const n = new Set(s);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });

  const options: { key: Key; icon: typeof CalendarRange; title: string; text: string }[] = [
    { key: "dates", icon: CalendarRange, title: "Flexible travel dates", text: "Moving a few days either way can change the fare." },
    {
      key: "airports",
      icon: PlaneTakeoff,
      title: "Alternative departure airports",
      text: otherAirports.length ? `Fly from ${otherAirports.slice(0, 2).join(" or ")} instead.` : "Fly from another UK airport instead.",
    },
    { key: "stops", icon: Waypoints, title: "Direct or connecting flights", text: "A connection can cost less; a direct flight saves time." },
  ];

  const send = () => {
    const notes = [
      picked.has("airports") && "Happy to fly from another UK airport.",
      picked.has("stops") && "Open to direct or connecting flights.",
    ]
      .filter(Boolean)
      .join(" ");
    openQuoteDialog({ flexibleDates: picked.has("dates"), notes });
  };

  return (
    <section aria-labelledby="flexible-title" className="bg-gradient-to-b from-accent-soft/50 to-white py-12 sm:py-16">
      <div className="container-site">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              <span aria-hidden className="h-0.5 w-6 rounded-full bg-gradient-to-r from-primary to-green" />
              Flexible travel plans? We&apos;ve got options
            </p>
            <h2 id="flexible-title" className="mt-3 text-balance font-display text-3xl leading-tight text-navy sm:text-4xl">
              A little flexibility can open up more options.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-muted md:text-right">Tick what works for you and an agent will check it.</p>
        </div>

        <div role="group" aria-label="What are you flexible on?" className="mt-7 grid gap-3 md:grid-cols-3">
          {options.map(({ key, icon: Icon, title, text }) => {
            const on = picked.has(key);
            return (
              <button
                key={key}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(key)}
                className={cn(
                  "group relative flex items-start gap-4 rounded-2xl border bg-white p-4 text-left shadow-sm transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy/5 sm:p-5",
                  on ? "border-primary ring-2 ring-primary/20" : "border-line hover:border-primary/40",
                )}
              >
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors",
                    on ? "bg-primary text-white" : "bg-accent-soft text-primary",
                  )}
                >
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="min-w-0 pr-6">
                  <span className="block font-bold text-navy">{title}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted">{text}</span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "absolute right-4 top-4 flex size-5 items-center justify-center rounded-full border transition-colors",
                    on ? "border-primary bg-primary text-white" : "border-line text-transparent",
                  )}
                >
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            type="button"
            onClick={send}
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-strong"
          >
            Let an agent find my options <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <p className="text-sm text-muted" aria-live="polite">
            {picked.size ? `${picked.size} selected: we'll add ${picked.size === 1 ? "it" : "them"} to your request.` : "Optional: pick any that apply."}
          </p>
        </div>
      </div>
    </section>
  );
}
