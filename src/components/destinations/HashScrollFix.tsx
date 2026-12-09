"use client";

import { useEffect } from "react";

/**
 * Arriving at /flights-to/<country>#section (or /holidays/destinations/<country>#section) must land on that section. The page content streams in behind the
 * segment's loading.tsx boundary (Cache Components + Partial Prefetching) and React reveals it just after the load
 * event, which is when the browser has already tried (and sometimes failed) to scroll to the fragment. This runs once
 * the content is in place: if there is a hash target and the visitor has not scrolled yet, it scrolls to it (CSS
 * scroll-margin on the sections keeps the heading clear of the sticky header). Renders nothing.
 */
export default function HashScrollFix() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || window.scrollY > 40) return;
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, []);
  return null;
}
