import FlightsToAfricaPage, { metadata as africaMetadata } from "../flights-to-africa/page";

/**
 * Campaign URL /flight-to-africa (8 Dec 2026): ads run on this exact URL, so it serves the Africa landing page
 * itself (no redirect). Same content, so its canonical is /flights-to-africa (the indexed page, in the sitemap).
 * Enquiries carry sourcePage "/flight-to-africa" for attribution.
 */
export const metadata = africaMetadata;

export default FlightsToAfricaPage;
