"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Castle,
  ChevronDown,
  Globe2,
  Headset,
  Landmark,
  LayoutGrid,
  MapPin,
  MountainSnow,
  Phone,
  Plane,
  TreePalm,
  Zap,
} from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import type { Region } from "@/data/airports";
import type { FlightMenuGroup, FlightMenuItem } from "@/lib/flight-menu";
import { cn } from "@/lib/utils";

const OPEN_DELAY = 120; // hover intent: ignore a cursor just passing over
const CLOSE_DELAY = 220; // grace period to move from the button into the panel
const CARDS = 4;

const regionIcon: Record<Region, typeof TreePalm> = {
  Africa: TreePalm,
  "Middle East": Landmark,
  "South Asia": Castle,
  Americas: Building2,
  "Asia Pacific": MountainSnow,
};

type Tab = "top" | "direct" | "best";
const tabs: { key: Tab; label: string }[] = [
  { key: "top", label: "Top routes" },
  { key: "direct", label: "Direct flights" },
  { key: "best", label: "Best fares" },
];

const promise = [
  { icon: MapPin, text: "UK travel agency" },
  { icon: Zap, text: "Quick quotations" },
  { icon: Headset, text: "Expert support" },
];
     
function DealCard({ item, showImage, onPick }: { item: FlightMenuItem; showImage: boolean; onPick: () => void }) {
  const Icon = regionIcon[item.region];
  return (
    <Link
      href={`/flights/${item.id}`}
      onClick={onPick}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
    >
      <span className="relative block aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary to-navy">
        {item.image && showImage ? (
          <Image src={item.image} alt="" fill sizes="11rem" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <span aria-hidden className="absolute -bottom-3 right-2 font-display text-5xl text-white/15">
            {item.code}
          </span>
        )}
        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[0.6875rem] font-semibold text-navy shadow-sm">
          <Icon aria-hidden className="size-3 text-primary" /> {item.region}
        </span>
      </span>
      <span className="flex flex-1 flex-col p-3">
        <span className="font-display text-base leading-tight text-navy">{item.city}</span>
        <span className="mt-0.5 text-xs text-muted">{item.route}</span>
        <span className="mt-auto flex items-end justify-between gap-2 pt-3">
          <span className="text-xs text-muted">
            from <span className="font-display text-lg tabular-nums text-primary">{item.price}</span>
          </span>
          <span aria-hidden className="flex size-8 items-center justify-center rounded-full bg-accent-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
            <ArrowRight className="size-4" />
          </span>
        </span>
      </span>
    </Link>
  );
}

/**
 * Desktop "Flights" mega menu (disclosure navigation pattern, not role="menu"). Split control:
 * the "Flights" text is a link to /flights; the chevron button beside it toggles the menu.
 * blue intro panel · region tiles + deal cards (Top routes / Direct / Best fares) · help panel.
 * - Hover with intent delays; also click / Enter / Space / ArrowDown on the button.
 * - Escape closes and returns focus to the button; closes on outside click, focus leaving and navigation.
 * - Panel fades and slides (opacity/transform only); page dims behind it. No motion for reduced-motion users.
 * - Closed = `invisible` (removed from tab order and accessibility tree). Card photos load only after
 *   the menu is first opened, so the menu adds no image requests to normal page loads.
 */
export default function FlightsMenu({ groups, label = "Flights" }: { groups: FlightMenuGroup[]; label?: string }) {
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);
  const [region, setRegion] = useState<Region | "all">("all");
  const [tab, setTab] = useState<Tab>("top");
  const panelId = useId();
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const isClient = useSyncExternalStore(() => () => {}, () => true, () => false);

  const show = (v: boolean) => {
    setOpen(v);
    if (v) setEverOpened(true);
  };
  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const later = (fn: () => void, ms: number) => {
    clear();
    timer.current = setTimeout(fn, ms);
  };

  // Close after navigating to another page (adjust state during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);
  useEffect(() => clear, []);

  const all = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const deals = useMemo(() => {
    let list = all.filter((i) => region === "all" || i.region === region);
    if (tab === "direct") list = list.filter((i) => i.stops === 0);
    const byRank = (x: FlightMenuItem, y: FlightMenuItem) =>
      (tab === "top" ? Number(y.featured) - Number(x.featured) : 0) || x.priceGBP - y.priceGBP;
    list = [...list].sort(byRank);
    // "Top routes" across all regions: one per region in region order (Africa first), then fill.
    if (tab === "top" && region === "all") {
      const firsts = groups.map((g) => list.find((i) => i.region === g.region)).filter(Boolean) as FlightMenuItem[];
      list = [...firsts, ...list.filter((i) => !firsts.includes(i))];
    }
    return list.slice(0, CARDS);
  }, [all, groups, region, tab]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
      button.current?.focus();
    }
  };
  const onButtonKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      show(true);
      requestAnimationFrame(() => document.getElementById(panelId)?.querySelector<HTMLElement>("a, button")?.focus());
    }
  };

  const regionTiles: { key: Region | "all"; label: string; icon: typeof TreePalm }[] = [
    { key: "all", label: "All regions", icon: LayoutGrid },
    ...groups.map((g) => ({ key: g.region, label: g.region, icon: regionIcon[g.region] })),
  ];

  return (
    <li
      ref={root}
      onMouseEnter={() => later(() => show(true), OPEN_DELAY)}
      onMouseLeave={() => later(() => setOpen(false), CLOSE_DELAY)}
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <span
        data-active={(!open && pathname.startsWith(routes.flights)) || undefined}
        className={cn(
          "inline-flex min-h-11 items-center rounded-full pl-4 pr-1 text-sm font-medium transition-colors duration-200",
          open ? "bg-primary text-white shadow-md shadow-primary/30" : "nav-link data-[active]:text-primary",
        )}
      >
        <Link
          href={routes.flights}
          aria-current={pathname === routes.flights ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={cn("inline-flex min-h-11 items-center", !open && "hover:text-primary")}
        >
          {label}
        </Link>
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${label} menu`}
          onClick={() => {
            clear();
            show(!open);
          }}
          onKeyDown={onButtonKey}
          className={cn("inline-flex size-9 items-center justify-center rounded-full", open ? "hover:bg-white/15" : "hover:text-primary")}
        >
          <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
        </button>
      </span>

      {isClient &&
        createPortal(
          <div
            aria-hidden
            className={cn(
              "pointer-events-none fixed inset-x-0 bottom-0 top-16 z-30 bg-navy/30 backdrop-blur-[2px] transition-opacity duration-300",
              open ? "opacity-100" : "opacity-0",
            )}
          />,
          document.body,
        )}

      {/* Floating card under the header, aligned to the site container. */}
      <div
        id={panelId}
        className={cn(
          "absolute inset-x-0 top-full pt-3",
          open
            ? "visible translate-y-0 opacity-100 transition-[opacity,transform] duration-300 ease-out"
            : "invisible -translate-y-2 opacity-0 transition-[opacity,transform,visibility] duration-200 ease-in",
        )}
      >
        <div className="container-site">
          <div className="grid overflow-hidden rounded-3xl bg-white shadow-2xl shadow-navy/25 ring-1 ring-line lg:grid-cols-[minmax(0,1fr)_15rem] xl:grid-cols-[14rem_minmax(0,1fr)_15rem]">
            {/* Intro panel (xl and up) */}
            <div className="relative isolate hidden flex-col justify-between overflow-hidden bg-primary-strong p-6 text-white xl:flex">
              {everOpened && (
                <Image src="/images/destinations/worldwide.jpg" alt="" fill sizes="14rem" className="-z-20 object-cover object-bottom opacity-70" />
              )}
              <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-primary-strong via-primary-strong/85 to-navy/60" />
              <div>
                <p className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-primary-strong">
                  <Plane aria-hidden className="size-3.5 fill-primary-strong" /> Flights
                </p>
                <p className="mt-4 font-display text-3xl leading-[1.05]">Explore flights worldwide</p>
                <p className="mt-3 text-sm leading-6 text-white/85">Find fares to top destinations from the UK.</p>
              </div>
              <ul className="mt-8 grid gap-3 text-sm">
                {promise.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2.5">
                    <Icon aria-hidden className="size-4 shrink-0 text-accent" /> {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Regions + deals */}
            <div className="p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-xl text-navy">Find flights by region</p>
                <Link href={routes.flights} onClick={() => setOpen(false)} className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-strong">
                  View all destinations <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div role="group" aria-label="Region" className="mt-3 grid grid-cols-7 gap-2">
                {regionTiles.map(({ key, label: l, icon: Icon }) => {
                  const on = region === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setRegion(key)}
                      className={cn(
                        "flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-xl border px-1 text-center text-[0.6875rem] font-semibold leading-tight transition-colors duration-200",
                        on ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-primary/40 hover:bg-mist",
                      )}
                    >
                      <Icon aria-hidden className={cn("size-5", on ? "text-white" : "text-primary")} strokeWidth={1.75} />
                      {l}
                    </button>
                  );
                })}
                <Link
                  href={routes.quote}
                  onClick={() => setOpen(false)}
                  className="flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-line px-1 text-center text-[0.6875rem] font-semibold leading-tight text-navy transition-colors hover:border-primary/40 hover:bg-mist"
                >
                  <Globe2 aria-hidden className="size-5 text-primary" strokeWidth={1.75} />
                  Anywhere else
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="font-display text-xl text-navy">Popular flight deals</p>
                <div role="group" aria-label="Sort deals" className="inline-flex rounded-full bg-mist p-1">
                  {tabs.map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      aria-pressed={tab === t.key}
                      onClick={() => setTab(t.key)}
                      className={cn(
                        "min-h-9 rounded-full px-3.5 text-xs font-semibold transition-colors duration-200",
                        tab === t.key ? "bg-white text-primary shadow-sm" : "text-muted hover:text-navy",
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {deals.length ? (
                <ul key={`${region}-${tab}`} className="mt-3 grid grid-cols-3 gap-3 xl:grid-cols-4">
                  {deals.map((d, i) => (
                    <li key={d.id} className={cn("menu-card-in", i === 3 && "hidden xl:block")} style={{ animationDelay: `${i * 50}ms` }}>
                      <DealCard item={d} showImage={everOpened} onPick={() => setOpen(false)} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 rounded-2xl border border-dashed border-line p-6 text-center text-sm text-muted">
                  No {tab === "direct" ? "direct " : ""}fares checked for this region yet.{" "}
                  <Link href={routes.quote} onClick={() => setOpen(false)} className="font-semibold text-primary underline-offset-4 hover:underline">
                    Ask us for a quote
                  </Link>
                </p>
              )}
              <p className="mt-3 text-xs text-muted">Indicative fares per person, recently checked by our team.</p>
            </div>

            {/* Help panel */}
            <aside className="relative flex flex-col bg-gradient-to-b from-accent-soft/80 to-mist p-6">
              <span aria-hidden className="flex size-11 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                <Headset className="size-5" />
              </span>
              <p className="mt-4 font-display text-2xl leading-tight text-navy">Need help finding a flight?</p>
              <p className="mt-2 text-sm leading-6 text-muted">Get a personalised quote from our travel experts.</p>
              <Link
                href={routes.quote}
                onClick={() => setOpen(false)}
                className="group mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-white shadow-md shadow-primary/30 transition-colors hover:bg-primary-strong"
              >
                Get a free quote <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={`tel:${siteConfig.contact.phoneIntl}`}
                className="mt-4 inline-flex min-h-11 items-center gap-2 border-t border-navy/10 pt-4 text-sm font-semibold text-navy hover:text-primary"
              >
                <Phone aria-hidden className="size-4 text-primary" /> {siteConfig.contact.phone}
              </a>
              <svg aria-hidden viewBox="0 0 160 80" fill="none" className="mt-auto h-16 w-40 self-end text-primary/40">
                <path d="M4 74 C 40 72, 60 50, 48 40 C 36 30, 20 46, 40 52 C 70 60, 110 40, 140 14" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 5" strokeLinecap="round" />
              </svg>
            </aside>
          </div>
        </div>
      </div>
    </li>
  );
}
