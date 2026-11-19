import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/flights/PageHero";
import { routes, siteConfig } from "@/config/site";

/**
 * DRAFT privacy notice: describes what the site actually collects today (see src/lib/enquiry.ts and
 * src/app/api/enquiry/route.ts). Company name, address, ICO number and retention period are
 * PLACEHOLDERS (CLAUDE.md "Open"). Keep `noindex` and out of the sitemap until legally reviewed.
 */
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How 123Flights collects and uses your personal data when you send a flight enquiry.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: true },
};

const PLACEHOLDER = "[to be confirmed]";

export default function PrivacyPolicyPage() {
  const { email } = siteConfig.contact;
  return (
    <main>
      <PageHero crumbs={[{ label: "Home", href: "/" }, { label: "Privacy policy" }]} title="Privacy policy" />
      <section className="bg-white py-12 sm:py-16">
        <div className="container-site">
          <article className="mx-auto max-w-3xl space-y-8 text-base leading-7 text-navy [&_h2]:font-display [&_h2]:text-2xl [&_li]:ml-5 [&_li]:list-disc [&_p]:text-muted [&_li]:text-muted">
            <p role="note" className="rounded-xl border border-dashed border-navy/30 bg-accent-soft px-4 py-3 text-sm font-medium !text-navy">
              Draft: this policy is being finalised. Company details marked “{PLACEHOLDER}” will be added before launch.
            </p>

            <section className="space-y-3">
              <h2>Who we are</h2>
              <p>
                123Flights is a UK flight enquiry service operated by {PLACEHOLDER}, registered address {PLACEHOLDER}.
                We are the data controller for the information you send us. Contact us at{" "}
                <a href={`mailto:${email}`} className="font-semibold text-primary underline underline-offset-4">{email}</a>.
              </p>
            </section>

            <section className="space-y-3">
              <h2>What we collect</h2>
              <p>When you send an enquiry we collect:</p>
              <ul className="space-y-1">
                <li>your name, email address and phone number;</li>
                <li>your trip details: airports, dates, passengers and cabin class;</li>
                <li>whether you would like to receive fare deals by email (only if you tick the box);</li>
                <li>the page you sent the enquiry from and any campaign tags in the link you followed.</li>
              </ul>
              <p>
                Our server briefly uses your IP address to stop spam and repeated submissions. It is not stored with
                your enquiry.
              </p>
            </section>

            <section className="space-y-3">
              <h2>How we use it</h2>
              <ul className="space-y-1">
                <li>To reply to your enquiry and send you a flight quote (steps you asked us to take).</li>
                <li>To send fare deals, only if you opted in. You can unsubscribe at any time.</li>
              </ul>
              <p>We never sell your data. An enquiry is not a booking.</p>
            </section>

            <section className="space-y-3">
              <h2>Who we share it with</h2>
              <p>
                Service providers that help us run the website and reply to you: our hosting provider (Vercel), our
                email delivery provider (Resend) and our content and enquiry storage provider (Sanity). They only
                process your data on our instructions.
              </p>
            </section>

            <section className="space-y-3">
              <h2>How long we keep it</h2>
              <p>We keep enquiries for {PLACEHOLDER}, then delete them.</p>
            </section>

            <section className="space-y-3">
              <h2>Your rights</h2>
              <p>
                Under UK data protection law you can ask to see, correct or delete your data, object to how we use it,
                or withdraw your marketing consent. Email{" "}
                <a href={`mailto:${email}`} className="font-semibold text-primary underline underline-offset-4">{email}</a>.
                You can also complain to the Information Commissioner&apos;s Office (ico.org.uk).
              </p>
            </section>

            <p>
              <Link href={routes.quote} className="font-semibold text-primary underline underline-offset-4">
                Back to your flight quote
              </Link>
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
