import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import MotionProvider from "@/components/motion/MotionProvider";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";
import { jsonLd } from "@/lib/utils";
import "./globals.css";

// One UI font + one display font, loaded once (CLAUDE.md). Both are variable fonts (one file each),
// SELF-HOSTED from src/fonts (latin subset, SIL Open Font License) so builds and dev servers never
// depend on downloading from Google Fonts. Plus Jakarta Sans 200–800; Bricolage Grotesque 200–800.
const uiFont = localFont({
  src: "../fonts/plus-jakarta-sans-latin.woff2",
  weight: "200 800",
  variable: "--font-ui",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

const displayFont = localFont({
  src: "../fonts/bricolage-grotesque-latin.woff2",
  weight: "200 800",
  variable: "--font-display-face",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

const title = "Cheap Flights to Africa & Worldwide from the UK | 123Flights";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: "%s | 123Flights",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "flights to Africa",
    "London to Lagos flights",
    "London to Accra flights",
    "London to Nairobi flights",
    "flights to Johannesburg",
    "UK to Nigeria flights",
    "UK to Ghana flights",
    "flight quote",
    "cheap flights from UK",
    "flights to Dubai",
    "flights to Pakistan",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
  },
  // Title/description/image auto-fill per page from its Open Graph / metadata (Next.js), so pages never
  // inherit the homepage's Twitter title.
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  category: "travel",
};

export const viewport: Viewport = {
  themeColor: "#102d46",
  colorScheme: "light",
};

const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelAgency",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      slogan: siteConfig.tagline,
      url: siteConfig.url,
      description: siteConfig.description,
      areaServed: "GB",
      telephone: siteConfig.contact.phoneIntl,
      email: siteConfig.contact.email,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: siteConfig.contact.phoneIntl,
        email: siteConfig.contact.email,
        areaServed: "GB",
        availableLanguage: "en-GB",
      },
      logo: absoluteUrl("/images/logo-trimmed.png"),
      // TODO: add postal address once supplied.
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      inLanguage: "en-GB",
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${uiFont.variable} ${displayFont.variable} h-full antialiased`}>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to
          <body> before React hydrates. Applies to this element's own attributes only, not its children. */}
      <body suppressHydrationWarning className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-navy px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organizationLd)} />
        <MotionProvider>
          <Header />
          <div id="main" className="flex-1">
            {children}
          </div>
          <Footer />
          <ScrollToTop />
        </MotionProvider>
      </body>
    </html>
  );
}
