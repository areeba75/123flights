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
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-[1280px] px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo className="text-white" />
            <p className="mt-1 text-sm font-semibold">{siteConfig.tagline}</p>
            <p className="mt-4 text-sm leading-6 text-white/75">
              Indicative fares on flights from the UK to Africa. Send an enquiry and a travel agent
              checks and quotes your fare.
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <span className="block text-white/60">{phoneLabel}</span>
                <a href={`tel:${phoneIntl}`} className="inline-flex min-h-11 items-center text-lg font-bold hover:text-lime">
                  {phone}
                </a>
              </li>
              <li>
                <span className="block text-white/60">{emailLabel}</span>
                <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-lime">
                  {email}
                </a>
              </li>
              <li>
                <span className="block text-white/60">{quoteNote}</span>
                <Link href={routes.quote} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-lime">
                  {quoteLabel}
                </Link>
              </li>
            </ul>
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                {group.title}
              </h2>
              <ul>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-sm text-white/85 transition-colors hover:text-white"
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
