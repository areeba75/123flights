"use client";

import PageHeading from "@/components/layout/PageHeading";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { routes, siteConfig } from "@/config/site";

/** Shown if loading a fare fails (e.g. the CMS is unreachable once Sanity is connected). */
export default function FlightDetailsError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <main className="bg-mist py-20">
      <div className="container-site max-w-xl text-center">
        <PageHeading className="font-display text-3xl text-navy">We couldn&apos;t load this flight</PageHeading>
        <p className="mt-3 text-muted">
          Please try again. If it keeps happening, call us on {siteConfig.contact.phone} and we&apos;ll quote this route for
          you.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-6 font-bold text-white hover:bg-primary-strong"
          >
            <RotateCcw aria-hidden className="size-4" /> Try again
          </button>
          <Link href={routes.flights} className="inline-flex min-h-12 items-center font-semibold text-primary underline underline-offset-4">
            Browse all flights
          </Link>
        </div>
      </div>
    </main>
  );
}
