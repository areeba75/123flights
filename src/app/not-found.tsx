import PageHeading from "@/components/layout/PageHeading";
import type { Metadata } from "next";
import Link from "next/link";
import { SectionCta } from "@/components/home/SectionHeading";
import { routes } from "@/config/site";

// Next.js serves this with a 404 status; noindex keeps it out of search results.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const links = [
  { label: "Flights to Africa & worldwide", href: routes.flights },
  { label: "Airline deals", href: "/flight-deals" },
  { label: "Contact our team", href: "/contact" },
];

export default function NotFound() {
  return (
    <main className="bg-mist py-20 sm:py-28">
      <div className="container-site text-center">
        <p aria-hidden className="font-display text-7xl text-primary sm:text-8xl">LHR → 404</p>
        <PageHeading className="mt-6 font-display text-4xl text-navy sm:text-5xl">This page has flown off</PageHeading>
        <p className="mx-auto mt-3 max-w-md text-lg text-muted">
          The link may be old or mistyped. Try one of these instead, or ask us for a quote.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <SectionCta href={routes.quote}>Get a flight quote</SectionCta>
          <SectionCta href="/" variant="outline">Back to home</SectionCta>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
