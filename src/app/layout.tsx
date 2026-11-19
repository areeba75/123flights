import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/motion/MotionProvider";
import { siteConfig } from "@/config/site";
import { jsonLd } from "@/lib/utils";
import "./globals.css";

// One UI font + one display font, loaded once (CLAUDE.md). Both are variable fonts: one file each.
const uiFont = Plus_Jakarta_Sans({
  variable: "--font-ui",
  subsets: ["latin"],
  display: "swap",
});

const displayFont = Bricolage_Grotesque({
  variable: "--font-display-face",
  subsets: ["latin"],
  display: "swap",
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
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  category: "travel",
};

export const viewport: Viewport = {
  themeColor: "#061d34",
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
      logo: `${siteConfig.url}/images/logo-trimmed.png`,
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
      <body className="flex min-h-full flex-col font-sans">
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
        </MotionProvider>
      </body>
    </html>
  );
}
