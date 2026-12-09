"use client";

import { useState, type FocusEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { africaAirports, allAirports, ukAirports, worldAirports } from "@/data/airports";
import { routes } from "@/config/site";
import { cn } from "@/lib/utils";
import type { FlightSearch } from "@/lib/search";

type Trip = "return" | "one-way";

const field =
  "flex min-h-13 flex-col justify-center rounded-lg border border-line bg-white px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/40";
const label = "text-xs font-semibold text-muted";
const control = "w-full min-w-0 bg-transparent text-[0.9375rem] font-semibold text-navy outline-none";

// Local YYYY-MM-DD. Read on focus (not during render) so prerendering stays deterministic.
const todayISO = () => new Date().toLocaleDateString("en-CA");

/**
 * `initial` pre-fills the form, e.g. from the current search on the results page.
 * `invalid` marks fields the submitted search got wrong (results page): that field starts EMPTY with a neutral
 * "Select …" placeholder and must be chosen before searching, instead of silently defaulting to an unrelated
 * airport. Without `invalid`, a fresh form keeps its usual defaults (London Heathrow → Lagos).
 */
export default function SearchForm({
  initial,
  invalid,
  className,
  layout = "row",
}: {
  initial?: Partial<FlightSearch>;
  invalid?: { from?: boolean; to?: boolean };
  className?: string;
  /** "stacked" = single column, for narrow sidebars. */
  layout?: "row" | "stacked";
}) {
  const stacked = layout === "stacked";
  const router = useRouter();
  const [trip, setTrip] = useState<Trip>(initial?.trip ?? "return");
  const [from, setFrom] = useState(initial?.from ?? (invalid?.from ? "" : "LHR"));
  const [to, setTo] = useState(initial?.to ?? (invalid?.to ? "" : "LOS"));
  const [depart, setDepart] = useState(initial?.depart ?? "");
  const [ret, setRet] = useState(initial?.ret ?? "");
  const [travellers, setTravellers] = useState(initial?.travellers ?? 1);
  const [cabin, setCabin] = useState<string>(initial?.cabin ?? "economy");
  // A valid airport from the URL that isn't in the short lists (e.g. a UK airport like EDI, or a destination such as
  // ZNZ from a country page) is shown as its own option, so the form displays what was actually searched.
  const extra = (code: string | undefined, listed: { code: string }[]) =>
    code && !listed.some((a) => a.code === code) ? allAirports.find((a) => a.code === code) : undefined;
  const extraFrom = extra(initial?.from, ukAirports);
  const extraTo = extra(initial?.to, [...africaAirports, ...worldAirports]);

  const setMinDate = (e: FocusEvent<HTMLInputElement>, floor?: string) => {
    const today = todayISO();
    e.currentTarget.min = floor && floor > today ? floor : today;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Belt and braces for the required placeholders: never search without both airports.
    if (!from || !to) return;
    // No personal data in the URL — route, dates and cabin only.
    const params = new URLSearchParams({ from, to, depart, travellers: String(travellers), cabin, trip });
    if (trip === "return" && ret) params.set("return", ret);
    router.push(`${routes.results}?${params.toString()}`);
  };

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Search flights"
      className={cn("rounded-2xl bg-white p-3 text-navy shadow-[0_20px_60px_rgba(6,29,52,0.35)] sm:p-4", className)}
    >
      <fieldset className="mb-3 flex gap-1" aria-label="Trip type">
        <legend className="sr-only">Trip type</legend>
        {(["return", "one-way"] as const).map((t) => (
          <label
            key={t}
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-primary",
              trip === t ? "bg-navy text-white" : "text-muted hover:bg-mist",
            )}
          >
            <input
              type="radio"
              name="trip"
              value={t}
              checked={trip === t}
              onChange={() => setTrip(t)}
              className="sr-only"
            />
            {t === "return" ? "Return" : "One way"}
          </label>
        ))}
      </fieldset>

      <div className={cn("grid gap-2", !stacked && "md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_0.8fr_1fr_auto]")}>
        <label className={field}>
          <span className={label}>From</span>
          <select
            name="from"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            required
            aria-invalid={invalid?.from && !from ? true : undefined}
            className={cn(control, !from && "text-muted")}
          >
            {!from && (
              <option value="" disabled>
                Select departure airport
              </option>
            )}
            {ukAirports.map((a) => (
              <option key={a.code} value={a.code}>
                {a.city} {a.name !== a.city ? a.name : ""} ({a.code})
              </option>
            ))}
            {extraFrom && (
              <option value={extraFrom.code}>
                {extraFrom.city} ({extraFrom.code})
              </option>
            )}
          </select>
        </label>

        <label className={field}>
          <span className={label}>To</span>
          <select
            name="to"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            required
            aria-invalid={invalid?.to && !to ? true : undefined}
            className={cn(control, !to && "text-muted")}
          >
            {!to && (
              <option value="" disabled>
                Select destination
              </option>
            )}
            {extraTo && (
              <option value={extraTo.code}>
                {extraTo.city} ({extraTo.code})
              </option>
            )}
            <optgroup label="Africa">
              {africaAirports.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.city} ({a.code})
                </option>
              ))}
            </optgroup>
            <optgroup label="Worldwide">
              {worldAirports.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.city} ({a.code})
                </option>
              ))}
            </optgroup>
          </select>
        </label>

        <label className={field}>
          <span className={label}>Depart</span>
          <input
            type="date"
            name="depart"
            required
            value={depart}
            onFocus={(e) => setMinDate(e)}
            onChange={(e) => {
              setDepart(e.target.value);
              if (ret && e.target.value > ret) setRet("");
            }}
            className={control}
          />
        </label>

        <label className={cn(field, trip === "one-way" && "opacity-50")}>
          <span className={label}>Return</span>
          <input
            type="date"
            name="return"
            required={trip === "return"}
            disabled={trip === "one-way"}
            value={ret}
            onFocus={(e) => setMinDate(e, depart)}
            onChange={(e) => setRet(e.target.value)}
            className={cn(control, "disabled:cursor-not-allowed")}
          />
        </label>

        <div className={cn(field, !stacked && "md:col-span-2 lg:col-span-1")}>
          <span className={label} aria-hidden>
            Travellers &amp; cabin
          </span>
          <div className="flex items-center gap-2">
            <select
              aria-label="Number of travellers"
              value={travellers}
              onChange={(e) => setTravellers(Number(e.target.value))}
              className={cn(control, "w-auto")}
            >
              {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "adult" : "adults"}
                </option>
              ))}
            </select>
            <select
              aria-label="Cabin class"
              value={cabin}
              onChange={(e) => setCabin(e.target.value)}
              className={cn(control, "text-sm font-medium text-muted")}
            >
              <option value="economy">Economy</option>
              <option value="premium-economy">Premium economy</option>
              <option value="business">Business</option>
              <option value="first">First</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className={cn(
            "flex min-h-13 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-bold text-white transition-colors hover:bg-primary-strong",
            !stacked && "md:col-span-2 lg:col-span-1",
          )}
        >
          <Search size={18} aria-hidden />
          Search flights
        </button>
      </div>
    </form>
  );
}
