import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, Send } from "lucide-react";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import PageHero from "@/components/flights/PageHero";
import { routes, siteConfig } from "@/config/site";
import { absoluteUrl, breadcrumbLd, openGraphFor } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";

export const metadata: Metadata = {
  // ≤ 60 characters with " | 123Flights" (was 62).
  title: "Contact Us: Call, Email or Get a Flight Quote",
  description: `Talk to our London travel team about flights to Africa and worldwide. Call ${siteConfig.contact.phone}, email us or send an enquiry for a free, no-obligation quote.`,
  alternates: { canonical: "/contact" },
  openGraph: openGraphFor("/contact"),
};

const contactLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact 123Flights",
  url: absoluteUrl("/contact"),
  mainEntity: {
    "@type": "TravelAgency",
    name: siteConfig.name,
    telephone: siteConfig.contact.phoneIntl,
    email: siteConfig.contact.email,
  },
};

export default function ContactPage() {
  const { phone, phoneIntl, phoneLabel, email, emailLabel, quoteLabel, quoteNote } = siteConfig.contact;
  const ways = [
    { icon: Phone, title: phone, note: phoneLabel, href: `tel:${phoneIntl}` },
    { icon: Mail, title: email, note: emailLabel, href: `mailto:${email}` },
    { icon: Send, title: quoteLabel, note: quoteNote, href: "#enquiry" },
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(contactLd)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        )}
      />
      <PageHero
        backgroundImage="/images/airline-deals/hero-gate.jpg"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        title={<>Contact our <span className="text-accent">travel team</span></>}
        intro="Call, email or send your trip details. A real travel agent replies with your options."
      >
        <ul className="grid gap-3 sm:grid-cols-3">
          {ways.map(({ icon: Icon, title, note, href }) => (
            <li key={title}>
              <a
                href={href}
                className="flex min-h-16 items-center gap-3 rounded-2xl border border-white/25 bg-navy-deep/80 px-4 py-3 backdrop-blur-md transition-colors hover:bg-navy-deep/90"
              >
                <Icon aria-hidden className="size-5 shrink-0 text-accent" />
                <span className="min-w-0">
                  <span className="block break-words font-bold">{title}</span>
                  <span className="block text-sm text-white/90">{note}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <section aria-labelledby="enquiry-title" className="bg-mist py-14 sm:py-16">
        <div className="container-site">
          <h2 id="enquiry-title" className="font-display text-3xl text-navy sm:text-4xl">
            Send us your trip details
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Tell us where and when. We&apos;ll check fares and reply with options. Prefer the full page?{" "}
            <Link href={routes.quote} className="font-semibold text-primary underline underline-offset-4">
              Request a quote
            </Link>
            .
          </p>
          <div id="enquiry" className="mt-6 scroll-mt-24">
            <EnquiryForm tone="light" />
          </div>
        </div>
      </section>

    </main>
  );
}
