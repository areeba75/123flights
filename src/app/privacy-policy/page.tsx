import type { Metadata } from "next";
import Link from "next/link";
import { FileClock, Mail } from "lucide-react";
import PageHero from "@/components/flights/PageHero";
import { routes, siteConfig } from "@/config/site";
import { openGraphFor } from "@/lib/seo";

/**
 * DRAFT privacy notice (audited 5 Dec 2026). It describes only what the site actually does today:
 * - forms: src/lib/enquiry.ts (flight + flight-details quote) and src/lib/holiday-enquiry.ts (holidays);
 * - delivery: emailed via Resend to the team mailbox (src/lib/enquiry-delivery.ts). Nothing is stored in
 *   Sanity yet (the `lead` document is a TODO), so Sanity is NOT listed as a recipient;
 * - IP address: used in memory for rate limiting / duplicate checks only, never put in the email;
 * - no analytics, advertising cookies or browser storage.
 * Everything marked <Pending> needs the business owner's confirmation (docs/legal-approval-checklist.md).
 * Keep `noindex` and out of the sitemap until the owner has approved the final wording. Do not fill a
 * placeholder with a guess. LAUNCH BLOCKER: noindex only hides the page from search; it does not make an
 * incomplete notice compliant. `siteConfig.privacyPolicyApproved` stays false (and the draft notice shows)
 * until the owner approves the complete notice.
 */
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How 123Flights collects and uses your personal data when you send a flight enquiry.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: openGraphFor("/privacy-policy"),
  robots: { index: false, follow: true },
};

/** A fact still awaiting owner confirmation. Visibly marked so it can never pass as final wording. */
function Pending({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded-md bg-accent-soft px-1.5 py-0.5 font-semibold text-primary-strong ring-1 ring-primary/20">
      [{children}: to be confirmed]
    </mark>
  );
}

/** Shown in the draft notice so the gaps are explicit (mirrors docs/legal-approval-checklist.md, section 3). */
const missingDetails = [
  "the company that runs 123Flights, its company number, registered address and ICO registration",
  "the lawful basis for each use of your data",
  "how long enquiries and server logs are kept",
  "our mailbox provider and safeguards for data processed outside the UK",
  "what is shared with airlines and suppliers if you book",
];

const sections = [
  { id: "who-we-are", title: "Who we are" },
  { id: "what-we-collect", title: "What we collect" },
  { id: "how-we-use-it", title: "How we use it" },
  { id: "who-we-share-it-with", title: "Who we share it with" },
  { id: "how-long-we-keep-it", title: "How long we keep it" },
  { id: "cookies", title: "Cookies" },
  { id: "your-rights", title: "Your rights" },
] as const;

function Section({ id, children }: { id: (typeof sections)[number]["id"]; children: React.ReactNode }) {
  const title = sections.find((s) => s.id === id)!.title;
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 space-y-3 border-t border-line pt-8 first:border-t-0 first:pt-0">
      <h2 id={`${id}-h`} className="font-display text-2xl text-navy">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function PrivacyPolicyPage() {
  const { email } = siteConfig.contact;
  const mail = (
    <a href={`mailto:${email}`} className="font-semibold text-primary underline underline-offset-4">
      {email}
    </a>
  );
  return (
    <main>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Privacy policy" }]} title="Privacy policy" />
      <section className="bg-mist py-12 sm:py-16">
        <div className="container-site grid gap-8 lg:grid-cols-[15rem_1fr] lg:items-start">
          {/* Contents (sticky on desktop) */}
          <nav aria-label="On this page" className="rounded-2xl border border-line bg-white p-5 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">On this page</p>
            <ol className="mt-3 space-y-1.5 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="inline-flex min-h-8 items-center text-navy underline-offset-4 hover:text-primary hover:underline">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="space-y-8 rounded-[1.75rem] border border-line bg-white p-6 text-base leading-7 text-navy sm:p-10 [&_li]:ml-5 [&_li]:list-disc [&_li]:text-muted [&_p]:text-muted">
            {!siteConfig.privacyPolicyApproved && (
              <div role="note" className="flex gap-3 rounded-2xl border border-dashed border-primary/40 bg-accent-soft px-4 py-3.5 text-sm !text-navy">
                <FileClock aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                <div className="space-y-2 !text-navy">
                  <p className="!text-navy">
                    <strong>Incomplete draft, not yet approved.</strong> This is not our final privacy notice. It is published for
                    review and is missing:
                  </p>
                  <ul className="space-y-0.5 [&_li]:!text-navy">
                    {missingDetails.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                  <p className="!text-navy">
                    Questions about your data in the meantime: {mail}. Last updated: <Pending>date</Pending>.
                  </p>
                </div>
              </div>
            )}

            <Section id="who-we-are">
              <p>
                123Flights is a UK flight and holiday enquiry service operated by <Pending>company name</Pending>, company number{" "}
                <Pending>company number</Pending>, registered address <Pending>registered address</Pending>. We are the data controller for
                the information you send us. ICO registration number: <Pending>ICO number</Pending>. Contact us at {mail}.
              </p>
            </Section>

            <Section id="what-we-collect">
              <p>When you send a flight or holiday enquiry we collect:</p>
              <ul className="space-y-1">
                <li>your name, email address and phone or WhatsApp number;</li>
                <li>
                  your trip details: airports or destination, dates or trip length, whether your dates are flexible, number of travellers,
                  cabin class or holiday style;
                </li>
                <li>anything you add in the notes box, the fare you asked about and any preferred airline;</li>
                <li>whether you would like offers by email (only if you tick the box);</li>
                <li>the page you sent the enquiry from and any campaign tags in the link you followed.</li>
              </ul>
              <p>
                Our server uses your IP address for a short time to stop spam and repeated submissions. It is not added to your enquiry.
                Our hosting provider keeps standard technical logs for <Pending>hosting log period</Pending>.
              </p>
            </Section>

            <Section id="how-we-use-it">
              <ul className="space-y-1">
                <li>To reply to your enquiry and send you a quote, because you asked us to.</li>
                <li>To send you offers by email, only if you ticked the box. You can ask us to stop at any time by emailing {mail}.</li>
              </ul>
              <p>We never sell your data. An enquiry is not a booking.</p>
              <p>
                Lawful basis for each use: <Pending>lawful basis</Pending>.
              </p>
            </Section>

            <Section id="who-we-share-it-with">
              <p>Service providers that help us run the website and reply to you. They only process your data on our instructions:</p>
              <ul className="space-y-1">
                <li>Vercel (website hosting);</li>
                <li>Resend (sends your enquiry to our team by email);</li>
                <li>
                  <Pending>our email and mailbox provider</Pending>.
                </li>
              </ul>
              <p>
                Where these providers process data outside the UK: <Pending>international transfer safeguards</Pending>.
              </p>
              <p>
                If you go on to book, we share the details needed with airlines and travel suppliers: <Pending>booking data sharing</Pending>.
              </p>
            </Section>

            <Section id="how-long-we-keep-it">
              <p>
                We keep enquiries for <Pending>retention period</Pending>, then delete them.
              </p>
            </Section>

            <Section id="cookies">
              <p>
                This website does not use analytics or advertising cookies. If that changes, we will update this policy and ask for your
                consent first.
              </p>
            </Section>

            <Section id="your-rights">
              <p>
                Under UK data protection law you can ask to see, correct or delete your data, object to how we use it, or withdraw your
                marketing consent. Email {mail}. You can also complain to the Information Commissioner&apos;s Office (ico.org.uk).
              </p>
            </Section>

            <div className="flex flex-wrap gap-3 border-t border-line pt-8">
              <Link
                href={routes.quote}
                className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-strong"
              >
                Get a flight quote
              </Link>
              <a
                href={`mailto:${email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-primary bg-white px-6 text-sm font-bold text-primary hover:bg-accent-soft"
              >
                <Mail aria-hidden className="size-4" /> Ask a privacy question
              </a>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
