"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

/**
 * "← Back to flight results". If the visitor came from a fare list on this site, go back in history
 * so their filters and scroll position are kept; otherwise open the results for this route.
 */
export default function BackToResults({ fallbackHref, tone = "light" }: { fallbackHref: string; tone?: "light" | "dark" }) {
  const router = useRouter();
  return (
    <Link
      href={fallbackHref}
      onClick={(e) => {
        const ref = document.referrer;
        const fromList = ref.startsWith(window.location.origin) && /\/(flights|flight-deals)(\/results)?(\?|$)/.test(new URL(ref).pathname + new URL(ref).search);
        if (fromList && window.history.length > 1) {
          e.preventDefault();
          router.back();
        }
      }}
      className={
        tone === "dark"
          ? "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white hover:text-accent"
          : "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:text-primary-strong"
      }
    >
      <ArrowLeft aria-hidden className="size-4" /> Back to flight results
    </Link>
  );
}
