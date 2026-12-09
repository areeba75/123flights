import { expect, test } from "@playwright/test";

/**
 * No React hydration errors (e.g. #418) on key pages, with and without prefers-reduced-motion.
 * A mismatch makes React discard the server HTML and re-render the page on the client. Regression guard for
 * 5 Dec 2026: markup rendered from framer-motion's useReducedMotion() differed between server and client
 * (fixed with src/lib/use-prefers-reduced-motion.ts).
 */
const pages = ["/", "/flights", "/holidays", "/request-a-quote", "/flight-deals", "/flights-to/nigeria", "/holidays/destinations/thailand", "/airline-deals/emirates", "/flights/lhr-los-01"];

for (const reducedMotion of ["reduce", "no-preference"] as const) {
  test.describe(`reduced motion: ${reducedMotion}`, () => {
    test.use({ reducedMotion });
    test("no page errors while hydrating", async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(`${page.url()}: ${e.message.slice(0, 120)}`));
      for (const path of pages) {
        await page.goto(path, { waitUntil: "load" });
        await page.waitForTimeout(500);
      }
      expect(errors).toEqual([]);
    });
  });
}
