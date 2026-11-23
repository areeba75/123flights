"use client";

import { useId, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Phone } from "lucide-react";
import { routes, siteConfig } from "@/config/site";
import type { AirlineMenuGroup } from "@/data/airline-guides";
import { cn } from "@/lib/utils";
import { useNavMenu } from "./useNavMenu";

/**
 * Desktop "Airlines" mega menu: same split control and behaviour as the Flights menu (useNavMenu).
 * "Airlines" goes to the directory (/flight-deals); the chevron toggles a compact grid of all airline
 * guides in five navigation groups (categories, not claims about where an airline flies).
 * Closed = `invisible`, so links leave the tab order; logos load only after the first open.
 * The panel is height-capped and scrolls internally on short screens.
 */
export default function AirlinesMenu({ groups, label = "Airlines" }: { groups: AirlineMenuGroup[]; label?: string }) {
  const panelId = useId();
  const { open, setOpen, everOpened, pathname, rootProps, buttonProps } = useNavMenu(panelId);
  const inSection = pathname === routes.deals || pathname.startsWith("/airline-deals/");
  const close = () => setOpen(false);
  const isClient = useSyncExternalStore(() => () => {}, () => true, () => false);
  const count = groups.reduce((n, g) => n + g.items.length, 0);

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
          href={routes.deals}
          aria-current={pathname === routes.deals ? "page" : undefined}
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

      {/* Same page dim as the Flights menu. */}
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
                <p className="font-display text-xl text-navy">Airline guides</p>
                <p className="text-xs text-muted">Routes, cabins and baggage tips for {count} airlines flying from the UK.</p>
              </div>
              <Link
                href={routes.deals}
                onClick={close}
                className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-primary px-4 text-sm font-bold text-primary transition-colors hover:bg-accent-soft"
              >
                View all airlines <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid grid-cols-[repeat(5,minmax(0,1fr))] gap-x-4 px-6 py-5 xl:gap-x-5">
              {groups.map((g) => (
                <div key={g.id} className="min-w-0">
                  <p className="flex items-center gap-2 border-b border-line pb-2 text-xs font-bold uppercase tracking-[0.14em] text-navy">
                    <span aria-hidden className="h-0.5 w-4 rounded-full bg-gradient-to-r from-primary to-green" />
                    {g.label}
                  </p>
                  <ul className="mt-2 grid gap-0.5">
                    {g.items.map((a) => (
                      <li key={a.slug} className="min-w-0">
                        <Link
                          href={a.href}
                          onClick={close}
                          aria-current={pathname === a.href ? "page" : undefined}
                          className="group flex min-h-12 min-w-0 items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors hover:bg-accent-soft aria-[current=page]:bg-accent-soft"
                        >
                          <span aria-hidden className="flex h-7 w-12 shrink-0 items-center justify-center rounded-md bg-white ring-1 ring-line">
                            {a.logo && everOpened ? (
                              <Image src={a.logo.src} alt="" width={a.logo.width} height={a.logo.height} sizes="3rem" className="h-auto max-h-5 w-auto max-w-10 object-contain" />
                            ) : (
                              <span className="font-display text-xs tracking-wider text-primary-strong">{a.iata}</span>
                            )}
                          </span>
                          <span className="min-w-0 leading-tight">
                            <span className="block text-sm font-semibold text-navy group-hover:text-primary">{a.name}</span>
                            <span className="hidden truncate text-xs text-muted xl:block">{a.line}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 bg-mist px-6 py-3.5 text-sm">
              <p className="text-muted">Can&apos;t see your airline? We quote many more.</p>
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
