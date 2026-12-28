import PageHeading from "@/components/layout/PageHeading";
import Link from "next/link";
import { SectionCta } from "@/components/home/SectionHeading";
import { routes } from "@/config/site";

/** No flight selected / unknown fare id. */
export default function FlightNotFound() {
  return (
    <main className="bg-mist py-20">
      <div className="container-site max-w-xl text-center">
        <PageHeading className="font-display text-3xl text-navy sm:text-4xl">We couldn&apos;t find that flight</PageHeading>
        <p className="mt-3 text-muted">The link may be old, or the fare has been removed. Browse current fares or ask us for a quote.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <SectionCta href={routes.flights}>Browse flights</SectionCta>
          <SectionCta href={routes.quote} variant="outline">Get a flight quote</SectionCta>
        </div>
        <Link href="/" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
          Back to home
        </Link>
      </div>
    </main>
  );
}
