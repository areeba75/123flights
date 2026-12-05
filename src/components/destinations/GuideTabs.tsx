"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

export type GuideTab = {
  label: string;
  /** Country-specific H3 shown at the top of the panel. */
  heading: string;
  paragraphs: string[];
  points?: string[];
};

/**
 * The country travel guide as tabs (4 Dec 2026): one short topic at a time instead of a long article.
 * WAI-ARIA tabs pattern (roving tabindex, arrow / Home / End keys). Every panel is rendered in the HTML
 * (inactive ones `hidden`), so the full guide stays crawlable and works without JavaScript styling.
 * Icons are passed in from the server as rendered elements.
 */
export default function GuideTabs({ tabs, icons }: { tabs: GuideTab[]; icons: React.ReactNode[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = (i: number) => {
    const next = (i + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 };
    if (e.key in map) {
      e.preventDefault();
      focusTab(map[e.key]);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
      <div
        role="tablist"
        aria-label="Travel guide topics"
        aria-orientation="vertical"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {tabs.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.label}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`${base}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "group flex min-h-12 shrink-0 items-center gap-3 rounded-2xl px-4 text-left text-sm font-semibold transition-colors",
                selected ? "bg-navy text-white shadow-lg shadow-navy/15" : "bg-mist text-navy hover:bg-accent-soft",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors",
                  selected ? "bg-white/15 text-accent" : "bg-white text-primary",
                )}
              >
                {icons[i]}
              </span>
              <span className="whitespace-nowrap">{t.label}</span>
            </button>
          );
        })}
      </div>

      {tabs.map((t, i) => (
        <div
          key={t.label}
          id={`${base}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className="min-w-0 rounded-3xl border border-line bg-white p-6 sm:p-8 lg:col-start-2 lg:row-start-1"
        >
          <h3 className="font-display text-2xl leading-tight text-navy sm:text-3xl">{t.heading}</h3>
          <div className="mt-4 grid max-w-2xl gap-3">
            {t.paragraphs.map((p, j) => (
              <p key={j} className="text-base leading-7 text-muted">
                {p}
              </p>
            ))}
          </div>
          {t.points && (
            <ul className="mt-5 grid max-w-2xl gap-2.5">
              {t.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-sm leading-6 text-navy">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {pt}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
