"use client";

import { useId, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowRight, ChevronDown, Palmtree, Phone } from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { useNavMenu } from "./useNavMenu";

export type DestinationMenuItem = { slug: string; name: string; line: string; href: string; flag?: ReactNode };
export type DestinationMenuGroup = { id: string; label: string; note: string; items: DestinationMenuItem[] };

const HOLIDAYS = "/holidays";

/**
 * Desktop "Holidays & Destinations" mega menu: same split control and behaviour as the Flights and
 * Airlines menus (useNavMenu). The label goes to /holidays; the chevron (or mouse hover) opens every
 * country page, Africa first (our focus) then worldwide, plus a card that jumps to the holiday form.
 * Flags are rendered on the server (Header) and passed in, so the flag library stays out of the client bundle.
 */
export default function DestinationsMenu({ groups, label }: { groups: DestinationMenuGroup[]; label: string }) {
  const panelId = useId();
  const { open, setOpen, pathname, rootProps, buttonProps } = useNavMenu(panelId);
  const inSection = pathname === HOLIDAYS || pathname.startsWith("/holidays/destinations/");
  const close = () => setOpen(false);
  const isClient = useSyncExternalStore(() => () => {}, () => true, () => false);
  const africa = groups.find((g) => g.id === "africa");
  const rest = groups.filter((g) => g.id !== "africa");

  const item = (c: DestinationMenuItem) => (
    <li key={c.slug} className="min-w-0">
      <Link
        href={c.href}
        onClick={close}
        aria-current={pathname === c.href ? "page" : undefined}
        className="group flex min-h-12 min-w-0 items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors hover:bg-accent-soft aria-[current=page]:bg-accent-soft"
      >
        <span aria-hidden className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-mist ring-1 ring-line">
          {c.flag}
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block text-sm font-semibold text-navy group-hover:text-primary">{c.name}</span>
          <span className="hidden truncate text-xs text-muted xl:block">{c.line}</span>
        </span>
      </Link>
    </li>
  );

  const heading = (g: DestinationMenuGroup) => (
    <p className="flex items-center gap-2 border-b border-line pb-2 text-xs font-bold uppercase tracking-[0.14em] text-navy">
      <span aria-hidden className="h-0.5 w-4 rounded-full bg-gradient-to-r from-primary to-green" />
      {g.label}
      <span className="font-medium normal-case tracking-normal text-muted">· {g.note}</span>
    </p>
  );

  return (
    <li {...rootProps}>
      <span
        data-active={(!open && inSection) || undefined}
        className={cn(
          "inline-flex min-h-11 items-center whitespace-nowrap rounded-full pl-3 pr-1 text-sm xl:pl-4 font-medium transition-colors duration-200",
          open ? "bg-primary text-white shadow-md shadow-primary/30" : "nav-link data-[active]:text-primary",
        )}
      >
        <Link
          href={HOLIDAYS}
          aria-current={pathname === HOLIDAYS ? "page" : undefined}
          onClick={close}
          className={cn("inline-flex min-h-11 items-center", !open && "hover:text-primary")}
        >
          {label}
        </Link>
        <button
          {...buttonProps}
          aria-label={`${label} menu`}
          className={cn("inline-flex size-9 items-center justify-center rounded-full", open ? "hover:bg-white/15" : "hover:text-primary")}
        >
          <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
        </button>
      </span>

      {/* Same page dim as the Flights and Airlines menus. */}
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
          <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-3xl bg-white shadow-2xl shadow-navy/20 ring-1 ring-line">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4">
              <div>
                <p className="font-display text-xl text-navy">Holidays &amp; destinations</p>
                <p className="text-xs text-muted">Airports, travel tips and recent fares for every country we cover.</p>
              </div>
              <Link
                href={`${HOLIDAYS}#destinations`}
                onClick={close}
                className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-primary px-4 text-sm font-bold text-primary transition-colors hover:bg-accent-soft"
              >
                View all destinations <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-x-4 px-6 py-5 xl:gap-x-5">
              {africa && (
                <div className="col-span-2 min-w-0">
                  {heading(africa)}
                  <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-0.5 xl:gap-x-5">{africa.items.map(item)}</ul>
                </div>
              )}
              <div className={cn("min-w-0", africa ? "col-span-2" : "col-span-4")}>
                {rest.map((g) => (
                  <div key={g.id} className="min-w-0">
                    {heading(g)}
                    <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-0.5 xl:gap-x-5">{g.items.map(item)}</ul>
                  </div>
                ))}
                {/* Holiday prompt fills the space under the shorter worldwide list. */}
                <Link
                  href={`${HOLIDAYS}#holiday-form`}
                  onClick={close}
                  className="group mt-4 flex items-center gap-3 rounded-2xl bg-accent-soft px-4 py-3 transition-colors hover:bg-accent-soft/70"
                >
                  <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <Palmtree className="size-5" />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-sm font-bold text-navy group-hover:text-primary">Planning a holiday?</span>
                    <span className="block text-xs text-muted">Beaches, city breaks and family escapes: tell us your plans.</span>
                  </span>
                  <ArrowRight aria-hidden className="ml-auto size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 bg-mist px-6 py-3.5 text-sm">
              <p className="text-muted">Can&apos;t see your destination? We quote flights to every country.</p>
              <div className="flex flex-wrap items-center gap-x-5">
                <a href={`tel:${siteConfig.contact.phoneIntl}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy hover:text-primary">
                  <Phone aria-hidden className="size-4 text-primary" /> {siteConfig.contact.phone}
                </a>
                <Link href={routes.quote} onClick={close} className="inline-flex min-h-11 items-center gap-1.5 font-bold text-primary hover:text-primary-strong">
                  Get a flight quote <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
