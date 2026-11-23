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
      {/* Subtle travel details: teal/green top line, a dotted flight path and a faint palm leaf. Decorative. */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary to-green" />
      <svg aria-hidden viewBox="0 0 900 260" fill="none" className="absolute -top-6 right-0 -z-10 h-56 w-[56rem] max-w-none opacity-40">
        <path d="M0 230 C 220 120, 420 220, 620 110 S 860 30, 900 40" stroke="var(--color-accent)" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="2 10" strokeLinecap="round" />
      </svg>
      <svg aria-hidden viewBox="0 0 200 200" fill="none" className="absolute -bottom-10 -right-10 -z-10 size-72 text-white opacity-[0.05]">
        <path fill="currentColor" d="M100 190c-4-46-2-90 8-126 3 39 2 83-8 126Z" />
        <path fill="currentColor" d="M108 64c-26-30-60-38-96-28 34 2 62 14 96 28Z" />
        <path fill="currentColor" d="M108 64c18-34 48-50 86-48-32 10-58 26-86 48Z" />
        <path fill="currentColor" d="M108 64c-34-6-64 6-88 34 30-18 58-26 88-34Z" />
        <path fill="currentColor" d="M108 64c30 0 56 16 74 46-24-24-48-38-74-46Z" />
      </svg>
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

        <div className="flex flex-col gap-2 pt-6 text-xs text-white/65 sm:flex-row sm:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          <p>Fares shown are indicative and are confirmed by our team before booking.</p>
        </div>
      </div>
    </footer>
  );
}
