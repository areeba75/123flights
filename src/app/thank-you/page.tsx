import PageHeading from "@/components/layout/PageHeading";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import { SectionCta } from "@/components/home/SectionHeading";
import { routes, siteConfig } from "@/config/site";

// Enquiry ≠ booking (CLAUDE.md rule 3): says "Enquiry received", never "confirmed". Not indexed.
export const metadata: Metadata = {
  title: "Enquiry received",
  robots: { index: false, follow: false },
};

const next = [
  "A travel agent checks fares for your route and dates.",
  "We email or call you with your options.",
  "You decide. Nothing is booked until you approve.",
];

export default function ThankYouPage() {
  const { phone, phoneIntl } = siteConfig.contact;
  return (
    <main className="bg-mist py-16 sm:py-24">
      <div className="container-site">
        <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 text-center shadow-sm sm:p-12">
          <CheckCircle2 aria-hidden className="mx-auto size-14 text-primary" />
          <PageHeading className="mt-4 font-display text-4xl sm:text-5xl">Enquiry received</PageHeading>
          <p className="mt-3 text-lg text-muted">Thank you. Your enquiry is with our team.</p>

          <ol className="mx-auto mt-8 grid max-w-md gap-3 text-left">
            {next.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-primary">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${phoneIntl}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-6 text-sm font-bold text-white transition-colors hover:bg-primary hover:text-white"
            >
              <Phone aria-hidden className="size-4" /> Need it sooner? Call {phone}
            </a>
            <SectionCta href={routes.flights} variant="outline">
              Browse flights
            </SectionCta>
          </div>
          <Link href="/" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
