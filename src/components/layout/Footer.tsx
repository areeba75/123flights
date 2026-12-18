import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Mail, Phone } from "lucide-react";
import { footerNav, routes, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import Logo from "./Logo";

// With cacheComponents, `new Date()` must be captured inside a cache scope.
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

/** Small-caps column title (a <p>: footer group titles are not part of the heading outline, docs/SEO.md). */
function ColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
      <span aria-hidden className="size-1.5 rounded-full bg-green" />
      {children}
    </p>
  );
}

/**
 * Site footer: compact four-column top (brand · Explore · Help & Support · Get in Touch), a legal row with
 * two SEPARATE accreditation cards, then the copyright bar.
 * - Mobile order: brand → contact + quote → Explore / Help side by side → legal → cards → copyright.
 *   (`lg:contents` lets the two link columns become their own grid columns on desktop.)
 * - Accreditation cards and the ATOL statement use the confirmed records in siteConfig.accreditations.
 * - Links keep 44px touch targets on phones and tighten on desktop.
 */
export default function Footer() {
  const { email, phone, phoneIntl, quoteLabel } = siteConfig.contact;
  const { accreditations } = siteConfig;
  const atolConfirmed = accreditations.some((a) => a.name === "ATOL");
  const [explore, help, legal] = footerNav;
  const linkClass = "inline-flex min-h-11 items-center text-sm text-white/85 transition-colors hover:text-accent lg:min-h-0 lg:py-0.5";

  return (
    <footer className="relative isolate bg-navy-deep text-white">
      {/* Brand line along the top edge. Decorative. */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary to-green" />

      <div className="container-site pb-6 pt-10 lg:pt-12">
        {/* Top: four columns on desktop (35 / 18 / 18 / 29) */}
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-[35fr_18fr_18fr_29fr] lg:gap-x-8">
          {/* 1 · Brand */}
          <div className="order-1">
            <Logo variant="footer" />
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/75">Flights from the UK to Africa and worldwide.</p>
          </div>

          {/* 2 & 3 · Explore + Help: two compact columns on phones/tablets, separate grid columns on desktop */}
          <div className="order-3 grid grid-cols-2 gap-x-6 sm:col-span-2 lg:contents">
            {[explore, help].map((group) => (
              <nav key={group.title} aria-label={group.title} className="lg:order-2">
                <ColumnTitle>{group.title}</ColumnTitle>
                <ul className="mt-2 lg:mt-3 lg:space-y-2">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* 4 · Get in Touch */}
          <div className="order-2 lg:order-4">
            <ColumnTitle>Get in Touch</ColumnTitle>
            <ul className="mt-2 lg:mt-3 lg:space-y-2">
              <li>
                <a href={`tel:${phoneIntl}`} className="inline-flex min-h-11 items-center gap-2.5 text-base font-bold hover:text-accent lg:min-h-0 lg:py-0.5">
                  <Phone aria-hidden className="size-4 text-accent" />
                  {phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold hover:text-accent lg:min-h-0 lg:py-0.5">
                  <Mail aria-hidden className="size-4 text-accent" />
                  {email}
                </a>
              </li>
            </ul>
            <Link
              href={routes.quote}
              className="group mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-primary-strong"
            >
              {quoteLabel}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </Link>
          </div>
        </div>

        {/* Legal information + accreditation cards (hidden while nothing is confirmed) */}
        {accreditations.length > 0 && (
        <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          {/* ATOL statement: client-supplied wording (25 Nov 2026). Renders ONLY with a confirmed ATOL accreditation
              (it says flights here are ATOL-protected). 5 Dec 2026: the printed address www.atol.org.uk/ATOLCertificate
              404s, so the visible address now matches the live destination exactly (owner to approve). */}
          {atolConfirmed && (
          <p className="max-w-xl text-xs leading-5 text-white/70">
            Some of the flights and flight-inclusive holidays on this website are financially protected by the ATOL scheme. ATOL
            protection does not apply to all holiday and travel services listed. Please ask us to confirm what protection may apply to
            your booking. For more information about financial protection and the ATOL Certificate go to{" "}
            <a
              href="https://www.atol.org/about-atol/atol-certificates/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline underline-offset-2 hover:text-accent"
            >
              www.atol.org/about-atol/atol-certificates
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
          )}

          {accreditations.length > 0 && (
            <ul aria-label="Accreditations" className="grid shrink-0 gap-3 min-[26rem]:grid-cols-2">
              {accreditations.map((a) => {
                const card = "flex h-full items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-3 text-white";
                const body = (
                  <>
                    <Image
                      src={a.logo.src}
                      alt=""
                      width={a.logo.width}
                      height={a.logo.height}
                      sizes="2.75rem"
                      className="size-11 shrink-0 rounded-md bg-white object-contain"
                    />
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block text-sm font-bold">{a.label}</span>
                      {a.number ? (
                        <span className="mt-0.5 block text-xs text-white/75">{a.number}</span>
                      ) : a.href && <span className="mt-0.5 block text-xs text-white/75">Check agency code</span>}
                    </span>
                    {a.href && <ExternalLink aria-hidden className="size-3.5 shrink-0 text-accent" />}
                  </>
                );
                return (
                  <li key={a.name}>
                    {a.href ? (
                      <a href={a.href} target="_blank" rel="noopener noreferrer" className={cn(card, "transition-colors hover:border-accent/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent")}>
                        {body}
                        <span className="sr-only"> (opens the {a.name} check page in a new tab)</span>
                      </a>
                    ) : (
                      <div className={card}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        )}

        {/* Copyright bar */}
        <div className="mt-6 flex flex-col gap-1 border-t border-white/10 pt-4 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {legal?.items.map((item) => (
              <Link key={item.href} href={item.href} className="inline-flex min-h-11 items-center hover:text-accent sm:min-h-0">
                {item.label}
              </Link>
            ))}
            <span aria-hidden className="h-3 w-px bg-white/20" />
            <span>{siteConfig.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
