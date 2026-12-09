"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNav, routes } from "@/config/site";
import type { AirlineMenuGroup } from "@/data/airline-guides";
import type { FlightMenuGroup } from "@/lib/flight-menu";
import type { DestinationMenuGroup } from "./DestinationsMenu";
import { cn } from "@/lib/utils";

/**
 * Mobile menu. "Flights" is a disclosure that expands to destinations grouped by region, each
 * linking to its cheapest live fare's details page, plus "View all flights". "Airlines" expands to
 * every airline guide in the same groups as the desktop menu, plus "View all airlines".
 * "Holidays & Destinations" expands to every country page (Africa, worldwide) plus "Plan a holiday". Tap only.
 */
export default function MobileNav({
  flightMenu = [],
  airlineMenu = [],
  destinationMenu = [],
}: {
  flightMenu?: FlightMenuGroup[];
  airlineMenu?: AirlineMenuGroup[];
  destinationMenu?: DestinationMenuGroup[];
}) {
  // Same rule as the desktop NavLink: exact page or a sub-page; hash links are never "current".
  const pathname = usePathname();
  const isCurrent = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));
  const [open, setOpen] = useState(false);
  // Performance (7 Dec 2026): the panel's ~110 links / flags (~30 KB of HTML on every page, also on desktop where this
  // menu never opens) are rendered only once the menu is first opened, then kept. The same links stay in the desktop
  // mega menus' server HTML, so crawlable internal linking is unchanged.
  const [everOpened, setEverOpened] = useState(false);
  const [flightsOpen, setFlightsOpen] = useState(false);
  const [airlinesOpen, setAirlinesOpen] = useState(false);
  const [destinationsOpen, setDestinationsOpen] = useState(false);
  const panelId = useId();
  const flightsId = useId();
  const airlinesId = useId();
  const destinationsId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  
  const close = () => {
    setOpen(false);
    setFlightsOpen(false);
    setAirlinesOpen(false);
    setDestinationsOpen(false);
  };

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setEverOpened(true);
          setOpen((v) => !v);
        }}
        className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-mist"
      >
        {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
      </button>

      <nav
        id={panelId}
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-white px-4 pb-6 pt-2 shadow-lg"
      >
        {everOpened && (
        <>
        <ul className="flex flex-col">
          {mainNav.map((item) =>
            item.href === routes.flights && flightMenu.length ? (
              <li key={item.href} className="border-b border-line">
                {/* Split control: "Flights" goes to /flights; the chevron expands the destinations. */}
                <div className="flex items-center justify-between">
                  <Link href={item.href} onClick={close} className="flex min-h-12 flex-1 items-center text-base font-medium">
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={flightsOpen}
                    aria-controls={flightsId}
                    aria-label={`${item.label} destinations`}
                    onClick={() => setFlightsOpen((v) => !v)}
                    className="flex size-12 items-center justify-center"
                  >
                    <ChevronDown aria-hidden className={cn("size-5 text-primary transition-transform", flightsOpen && "rotate-180")} />
                  </button>
                </div>
                <div id={flightsId} hidden={!flightsOpen} className="pb-3">
                  {flightMenu.map((g) => (
                    <div key={g.region} className="mt-2">
                      <p className="px-1 text-xs font-bold uppercase tracking-[0.14em] text-muted">{g.region}</p>
                      <ul className="mt-1 grid grid-cols-2 gap-1">
                        {g.items.map((it) => (
                          <li key={it.id}>
                            <Link
                              href={it.href}
                              onClick={close}
                              className="flex min-h-11 flex-col justify-center rounded-lg bg-mist px-3 py-1.5"
                            >
                              <span className="text-sm font-semibold text-navy">{it.city}</span>
                              <span className="text-xs tabular-nums text-muted">{it.price ? `from ${it.price}` : "See flights"}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <Link href={routes.flights} onClick={close} className="mt-3 inline-flex min-h-11 items-center px-1 text-sm font-semibold text-primary">
                    View all flights →
                  </Link>
                  <p className="px-1 text-xs text-muted">Starting-from fares per person.</p>
                </div>
              </li>
            ) : item.href === routes.deals && airlineMenu.length ? (
              <li key={item.href} className="border-b border-line">
                {/* Split control: "Airlines" goes to the directory; the chevron expands every airline guide. */}
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn("flex min-h-12 flex-1 items-center text-base font-medium", pathname === item.href && "font-semibold text-primary")}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={airlinesOpen}
                    aria-controls={airlinesId}
                    aria-label={`${item.label}: all airline guides`}
                    onClick={() => setAirlinesOpen((v) => !v)}
                    className="flex size-12 items-center justify-center"
                  >
                    <ChevronDown aria-hidden className={cn("size-5 text-primary transition-transform", airlinesOpen && "rotate-180")} />
                  </button>
                </div>
                <div id={airlinesId} hidden={!airlinesOpen} className="pb-3">
                  {airlineMenu.map((g) => (
                    <div key={g.id} className="mt-2">
                      <p className="px-1 text-xs font-bold uppercase tracking-[0.14em] text-muted">{g.label}</p>
                      <ul className="mt-1 grid gap-1 min-[26rem]:grid-cols-2">
                        {g.items.map((a) => (
                          <li key={a.slug}>
                            <Link
                              href={a.href}
                              onClick={close}
                              aria-current={pathname === a.href ? "page" : undefined}
                              className="flex min-h-11 flex-col justify-center rounded-lg bg-mist px-3 py-1.5 aria-[current=page]:bg-accent-soft"
                            >
                              <span className="text-sm font-semibold text-navy">{a.name}</span>
                              <span className="text-xs text-muted">{a.line}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <Link href={routes.deals} onClick={close} className="mt-3 inline-flex min-h-11 items-center px-1 text-sm font-semibold text-primary">
                    View all airlines →
                  </Link>
                </div>
              </li>
            ) : item.href === "/holidays" && destinationMenu.length ? (
              <li key={item.href} className="border-b border-line">
                {/* Split control: the label goes to /holidays; the chevron expands every country page. */}
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn("flex min-h-12 flex-1 items-center text-base font-medium", pathname === item.href && "font-semibold text-primary")}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={destinationsOpen}
                    aria-controls={destinationsId}
                    aria-label={`${item.label}: all destinations`}
                    onClick={() => setDestinationsOpen((v) => !v)}
                    className="flex size-12 items-center justify-center"
                  >
                    <ChevronDown aria-hidden className={cn("size-5 text-primary transition-transform", destinationsOpen && "rotate-180")} />
                  </button>
                </div>
                <div id={destinationsId} hidden={!destinationsOpen} className="pb-3">
                  {destinationMenu.map((g) => (
                    <div key={g.id} className="mt-2">
                      <p className="px-1 text-xs font-bold uppercase tracking-[0.14em] text-muted">{g.label}</p>
                      <ul className="mt-1 grid grid-cols-2 gap-1">
                        {g.items.map((c) => (
                          <li key={c.slug}>
                            <Link
                              href={c.href}
                              onClick={close}
                              aria-current={pathname === c.href ? "page" : undefined}
                              className="flex min-h-11 items-center gap-2 rounded-lg bg-mist px-3 py-1.5 aria-[current=page]:bg-accent-soft"
                            >
                              <span aria-hidden className="flex size-5 shrink-0 overflow-hidden rounded-full ring-1 ring-line">
                                {c.flag}
                              </span>
                              <span className="min-w-0 text-sm font-semibold leading-tight text-navy">{c.name}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="mt-3 flex flex-wrap gap-x-5">
                    <Link href="/holidays#destinations" onClick={close} className="inline-flex min-h-11 items-center px-1 text-sm font-semibold text-primary">
                      View all destinations →
                    </Link>
                    <Link href="/holidays#holiday-form" onClick={close} className="inline-flex min-h-11 items-center px-1 text-sm font-semibold text-primary">
                      Plan a holiday →
                    </Link>
                  </div>
                </div>
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center border-b border-line text-base font-medium",
                    isCurrent(item.href) && "font-semibold text-primary",
                  )}
                > 
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
        <Link
          href={routes.quote}
          onClick={close}
          className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-primary font-semibold text-white"
        >
          Get a flight quote
        </Link>
        </>
        )}
      </nav>
    </div>
  );
}  

