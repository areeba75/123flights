"use client";

import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { usePathname } from "next/navigation";

const OPEN_DELAY = 120; // hover intent: ignore a cursor just passing over
const CLOSE_DELAY = 220; // grace period to move from the button into the panel

/**
 * Shared behaviour for the header mega menus (Flights, Airlines): disclosure pattern, not role="menu".
 * - Hover with intent delays (mouse only: touch "hover" is ignored, so touch users tap the chevron).
 * - Click / Enter / Space toggle; ArrowDown opens and focuses the first item.
 * - Escape closes and returns focus to the button; closes on outside pointer, focus leaving and navigation.
 */
export function useNavMenu(panelId: string) {
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const focusFirst = useRef(false);
  const pathname = usePathname();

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

  // ArrowDown: focus the first item once the panel has rendered visible (it is `invisible` while closed).
  useEffect(() => {
    if (!open || !focusFirst.current) return;
    focusFirst.current = false;
    // Retry for a few frames: the panel can still be `visibility: hidden` for a frame after opening.
    let frame = 0;
    let tries = 0;
    const tryFocus = () => {
      const first = document.getElementById(panelId)?.querySelector<HTMLElement>("a, button");
      first?.focus();
      if (first && document.activeElement !== first && ++tries < 15) frame = requestAnimationFrame(tryFocus);
    };
    frame = requestAnimationFrame(tryFocus);
    return () => cancelAnimationFrame(frame);
  }, [open, panelId]);

  const rootProps = {
    ref: root,
    onPointerEnter: (e: ReactPointerEvent) => {
      if (e.pointerType === "mouse") later(() => show(true), OPEN_DELAY);
    },
    onPointerLeave: (e: ReactPointerEvent) => {
      if (e.pointerType === "mouse") later(() => setOpen(false), CLOSE_DELAY);
    },
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
        button.current?.focus();
      }
    },
    onBlur: (e: FocusEvent) => {
      if (!root.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
    },
  };

  const buttonProps = {
    ref: button,
    type: "button" as const,
    "aria-expanded": open,
    "aria-controls": panelId,
    onClick: () => {
      clear();
      show(!open);
    },
    onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        clear();
        if (open) {
          document.getElementById(panelId)?.querySelector<HTMLElement>("a, button")?.focus();
          return;
        }
        focusFirst.current = true;
        show(true);
      }
    },
  };

  return { open, setOpen, everOpened, pathname, rootProps, buttonProps };
}
    