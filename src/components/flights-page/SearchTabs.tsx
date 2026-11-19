"use client";

import { useId, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, Plane, Repeat, Users } from "lucide-react";
import SearchForm from "@/components/search/SearchForm";
import { routes } from "@/config/site";
import { cn } from "@/lib/utils";

const tabs = [
  { key: "flights", label: "Flights", icon: Plane },
  { key: "multi", label: "Multi-city", icon: Repeat },
  { key: "group", label: "Group travel", icon: Users },
] as const;
type Tab = (typeof tabs)[number]["key"];

/**
 * Search panel with tabs (WAI-ARIA tabs, arrow keys move between them).
 * "Flights" searches our checked fares (→ /flights/results). Multi-city and group trips can't be
 * searched as indicative fares, so those tabs hand over to a quote with the purpose noted.
 */
export default function SearchTabs() {
  const uid = useId();
  const [active, setActive] = useState<Tab>("flights");
  const onKey = (e: KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.key === active);
    const next = e.key === "ArrowRight" ? (i + 1) % tabs.length : e.key === "ArrowLeft" ? (i - 1 + tabs.length) % tabs.length : null;
    if (next === null) return;
    e.preventDefault();
    setActive(tabs[next].key);
    document.getElementById(`${uid}-tab-${tabs[next].key}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Trip type" onKeyDown={onKey} className="flex gap-1 overflow-x-auto pl-1 sm:pl-6">
        {tabs.map(({ key, label, icon: Icon }) => {
          const on = active === key;
          return (
            <button
              key={key}
              id={`${uid}-tab-${key}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`${uid}-panel-${key}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(key)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-t-2xl px-3.5 text-sm font-semibold transition-colors sm:px-5",
                on ? "bg-primary text-white" : "bg-white/70 text-navy hover:bg-white",
              )}
            >
              <Icon aria-hidden className="size-4" /> {label}
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl bg-white p-3 shadow-2xl shadow-navy/10 ring-1 ring-line sm:p-4">
        <div role="tabpanel" id={`${uid}-panel-flights`} aria-labelledby={`${uid}-tab-flights`} hidden={active !== "flights"}>
          <SearchForm className="p-0 shadow-none sm:p-0" />
        </div>
        {(["multi", "group"] as const).map((key) => (
          <div
            key={key}
            role="tabpanel"
            id={`${uid}-panel-${key}`}
            aria-labelledby={`${uid}-tab-${key}`}
            hidden={active !== key}
            className="flex flex-col gap-4 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4"
          >
            <p className="max-w-xl text-sm leading-6 text-muted">
              <strong className="block font-display text-lg text-navy">
                {key === "multi" ? "Several stops in one trip?" : "Travelling as a family or group?"}
              </strong>
              {key === "multi"
                ? "Multi-city routes are priced by a travel agent. Tell us your cities and dates and we'll quote the best combination."
                : "Tell us how many are travelling and your dates. A travel agent will quote for everyone together."}
            </p>
            <Link
              href={`${routes.quote}?purpose=group`}
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-white hover:bg-primary-strong"
            >
              Get a {key === "multi" ? "multi-city" : "group"} quote <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
