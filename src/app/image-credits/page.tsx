import PageHeading from "@/components/layout/PageHeading";
import type { Metadata } from "next";
import Link from "next/link";
import { portOfSpainPhoto } from "@/data/campaign-landings";
import type { PhotoCredit } from "@/data/country-explore";
import { dubaiAirportPhoto, jfkAirportPhoto } from "@/data/destination-flight-presentation";
import { explorePhotos } from "@/data/explore-photos";
import { openGraphFor } from "@/lib/seo";

/**
 * Image credits (14 Dec 2026, client: remove the inline "Photos: …" lines from every page). Photos from Wikimedia
 * Commons under CC BY / CC BY-SA must still be attributed, so ALL credits live here, linked from the footer. Source: the
 * explore-photo manifest (src/data/explore-photos.ts) + the few photos with their own credit record. Add any new
 * credited photo to the manifest and it appears here. noindex, not in the sitemap.
 */
export const metadata: Metadata = {
  title: "Image credits",
  description: "Credits and licences for the photographs used on 123Flights.",
  alternates: { canonical: "/image-credits" },
  openGraph: openGraphFor("/image-credits"),
  robots: { index: false, follow: true },
};

// Independence Arch, Accra (used on the Ghana flight page; credit record lives in that page's data).
const independenceArch: { alt: string; credit: PhotoCredit } = {
  alt: "Independence Arch at Black Star Square in Accra",
  credit: {
    author: "George Appiah",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Independence_Arch_-_Accra,_Ghana1.jpg",
    title: "Independence Arch - Accra, Ghana1.jpg",
  },
};

const link = "font-semibold text-primary-strong underline underline-offset-2 hover:text-navy";

export default function ImageCreditsPage() {
  const all: { credit: PhotoCredit }[] = [
    ...Object.values(explorePhotos),
    { alt: portOfSpainPhoto.credit.title, credit: portOfSpainPhoto.credit },
    dubaiAirportPhoto,
    jfkAirportPhoto,
    independenceArch,
  ];
  const seen = new Set<string>();
  const items = all
    .filter(({ credit }) => !seen.has(credit.source) && seen.add(credit.source))
    .sort((a, b) => a.credit.title.localeCompare(b.credit.title));

  return (
    <main className="bg-white py-14 sm:py-20">
      <div className="container-site">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/" className="inline-flex min-h-11 items-center hover:text-navy">Home</Link> / <span aria-current="page">Image credits</span>
        </nav>
        <PageHeading className="mt-2 font-display text-4xl leading-tight text-navy sm:text-5xl">Image credits</PageHeading>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          Many destination photographs on this site come from Wikimedia Commons and are used under Creative Commons licences. Photos
          were cropped and resized. Thank you to the photographers below.
        </p>
        <ul className="mt-10 grid gap-x-10 gap-y-4 text-sm leading-6 text-muted lg:grid-cols-2">
          {items.map(({ credit }) => (
            <li key={credit.source} className="border-b border-line pb-3">
              <a href={credit.source} className={link} rel="noopener noreferrer" target="_blank">
                {credit.title.replace(/^File:/, "")}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <br />
              By {credit.author} (
              {credit.licenceUrl ? (
                <a href={credit.licenceUrl} className={link} rel="noopener noreferrer license" target="_blank">
                  {credit.licence}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                credit.licence
              )}
              ), via Wikimedia Commons
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
