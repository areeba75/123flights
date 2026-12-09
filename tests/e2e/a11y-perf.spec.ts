import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/**
 * Accessibility + performance regression guards (Prompt 10 audit, 7 Dec 2026).
 * - axe-core, WCAG 2.2 A/AA rules: no violations on the main templates at phone and desktop widths.
 * - Lightweight performance budgets measured in the browser (Lighthouse itself is a manual audit; see docs):
 *   layout shift, LCP image priority, JavaScript weight and below-the-fold lazy loading.
 */
const TEMPLATES = [
  "/", "/flights", "/flights/lhr-los-01", "/flights/results?from=LHR&to=LOS", "/flight-deals", "/airline-deals/emirates",
  "/holidays", "/flights-to/nigeria", "/holidays/destinations/kenya", "/request-a-quote", "/contact", "/privacy-policy", "/thank-you",
];

test.describe("site-wide accessibility", () => {
  // Check stable rendering. The carousel suite exercises motion separately.
  test.use({ reducedMotion: "reduce" });

  for (const width of [390, 1440]) {
    for (const path of TEMPLATES) {
      test(`axe: ${width}px ${path}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        const response = await page.goto(path, { waitUntil: "load" });
        expect(response?.status()).toBe(200);
        await page.evaluate(() => document.fonts.ready);

        if (path === "/") {
          await page.getByRole("button", { name: "Pause slideshow" }).click();
          await expect(page.getByRole("button", { name: "Play slideshow" })).toBeVisible();
        }

        // Bring scroll-revealed sections into view before axe measures their contrast.
        await page.evaluate(async () => {
          const nextFrame = () => new Promise<number>((resolve) => requestAnimationFrame(resolve));
          const step = Math.floor(window.innerHeight / 2);
          for (let top = 0; top < document.documentElement.scrollHeight; top += step) {
            window.scrollTo({ top, behavior: "instant" });
            await nextFrame();
            await nextFrame();
          }
          window.scrollTo({ top: 0, behavior: "instant" });
        });
        await page.waitForFunction(() =>
          Array.from(document.querySelectorAll<HTMLElement>("main [style*='opacity']")).every((element) => {
            const opacity = Number(getComputedStyle(element).opacity);
            return opacity === 0 || opacity === 1;
          }),
        );

        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
      });
    }
  }
});

const BUDGET_PAGES = ["/", "/flights-to/nigeria", "/flights", "/flights/lhr-los-01", "/airline-deals/emirates", "/request-a-quote"];

test.describe("performance budgets (mobile)", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("CLS < 0.1, LCP image eager + high priority, JS < 400 KB, below-fold images lazy", async ({ page }) => {
    test.setTimeout(120_000);
    for (const path of BUDGET_PAGES) {
      await page.addInitScript(() => {
        (window as unknown as { __cls: number }).__cls = 0;
        new PerformanceObserver((list) => {
          for (const e of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
            if (!e.hadRecentInput) (window as unknown as { __cls: number }).__cls += e.value;
          }
        }).observe({ type: "layout-shift", buffered: true });
      });
      await page.goto(path, { waitUntil: "load" });
      await page.waitForTimeout(2500); // streamed content, hero reveal, sticky bar
      const m = await page.evaluate(async () => {
        const lcp = await new Promise<PerformanceEntry & { element?: Element }>((resolve) =>
          new PerformanceObserver((l) => resolve(l.getEntries().at(-1) as PerformanceEntry & { element?: Element })).observe({ type: "largest-contentful-paint", buffered: true }),
        );
        const el = lcp.element;
        const js = performance.getEntriesByType("resource").filter((r) => (r as PerformanceResourceTiming).initiatorType === "script" || r.name.endsWith(".js"));
        const below = [...document.querySelectorAll<HTMLImageElement>("main img")].filter((i) => i.getBoundingClientRect().top > window.innerHeight * 2);
        return {
          cls: (window as unknown as { __cls: number }).__cls,
          lcpTag: el?.tagName,
          lcpPriority: el?.getAttribute("fetchpriority"),
          lcpLoading: el?.getAttribute("loading"),
          jsKB: Math.round(js.reduce((s, r) => s + ((r as PerformanceResourceTiming).transferSize || (r as PerformanceResourceTiming).encodedBodySize), 0) / 1024),
          eagerBelowFold: below.filter((i) => i.getAttribute("loading") !== "lazy").map((i) => i.getAttribute("src")?.slice(0, 60)),
        };
      });
      expect(m.cls, `${path} CLS`).toBeLessThan(0.1);
      if (m.lcpTag === "IMG") {
        expect(m.lcpPriority, `${path} LCP image fetchpriority`).toBe("high");
        expect(m.lcpLoading, `${path} LCP image loading`).not.toBe("lazy");
      }
      expect(m.jsKB, `${path} JS KB`).toBeLessThan(400);
      expect(m.eagerBelowFold, `${path} eager images far below the fold`).toEqual([]);
    }
  });
});
