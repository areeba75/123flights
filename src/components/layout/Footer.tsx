import Link from "next/link";
import { footerNav, routes, siteConfig } from "@/config/site";
import Logo from "./Logo";

// With cacheComponents, `new Date()` must be captured inside a cache scope.
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  const { email, emailLabel, phone, phoneIntl, phoneLabel, quoteLabel, quoteNote } = siteConfig.contact;

  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-b from-navy to-navy-deep text-white">
      {/* Brand line along the top edge. Decorative. */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary to-green" />
      <div className="container-site pb-8 pt-14 sm:pt-16">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo variant="footer" />
            <p className="mt-4 text-sm leading-6 text-white/75">
              Flights from the UK to Africa and worldwide. Tell us your trip and a real travel agent sends your best fare.
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <span className="block text-white/60">{phoneLabel}</span>
                <a href={`tel:${phoneIntl}`} className="inline-flex min-h-11 items-center text-lg font-bold hover:text-accent">
                  {phone}
                </a>
              </li>
              <li>
                <span className="block text-white/60">{emailLabel}</span>
                <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-accent">
                  {email}
                </a>
              </li>
              <li>
                <span className="block text-white/60">{quoteNote}</span>
                <Link href={routes.quote} className="mt-1 inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-primary-strong">
                  {quoteLabel}
                </Link>
              </li>
            </ul>
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                <span aria-hidden className="size-1.5 rounded-full bg-green" />
                {group.title}
              </p>
              <ul>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-sm text-white/85 transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Plain-English service note. No ATOL/ABTA/IATA or protection claims until verified (CLAUDE.md "Open"). */}
        <div className="border-b border-white/10 py-6">
          <p className="max-w-3xl text-sm leading-6 text-white/75">
            <span className="font-semibold text-white">Important information: </span>
            {siteConfig.name} is a flight enquiry and quotation service. Fares shown on this website are indicative,
            per person and in GBP. Our team confirms the price, availability, baggage and fare conditions with you
            before anything is booked.
          </p>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-xs text-white/65 sm:flex-row sm:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
