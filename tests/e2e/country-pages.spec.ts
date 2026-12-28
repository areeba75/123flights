import { expect, test, type Page } from "@playwright/test";

/**
 * The 16 FLIGHT country pages (/flights-to/[slug]; holiday pages: country-journeys.spec.ts): layout at 390 / 768 / 1024 / 1440, SEO metadata and
 * structured data, CTA context, mobile swipe rows + sticky quote bar, anchors and keyboard access.
 */
const SLUGS = [
  "nigeria", "ghana", "kenya", "south-africa", "ethiopia", "uganda", "tanzania", "zimbabwe",
  "egypt", "morocco", "united-arab-emirates", "pakistan", "india", "united-states", "canada", "thailand",
];
const WIDTHS = [390, 768, 1024, 1440] as const;

/** Waits until the streamed page content is in place (React reveals it just after the load event). */
async function openCountry(page: Page, slug: string, hash = "") {
  const res = await page.goto(`/flights-to/${slug}${hash}`, { waitUntil: "load" });
  await expect(page.locator("#country-faqs")).toBeAttached();
  return res;
}

for (const width of WIDTHS) {
  test(`all 16 pages render cleanly at ${width}px`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 900 });
    for (const slug of SLUGS) {
      const res = await openCountry(page, slug);
      expect(res?.status(), slug).toBe(200);
      const r = await page.evaluate(async () => {
        // Scroll through so lazy images load, then check them.
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        await new Promise((r) => setTimeout(r, 400));
        const imgs = [...document.querySelectorAll<HTMLImageElement>("main img")];
        return {
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          h1: document.querySelectorAll("h1").length,
          heroLoaded: (() => { const i = document.querySelector<HTMLImageElement>("[data-country-hero] img"); return !!i && i.complete && i.naturalWidth > 0; })(),
          broken: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc.slice(-60)),
          missingAlt: imgs.filter((i) => !i.hasAttribute("alt")).length,
        };
      });
      expect(r.overflow, `${slug}: horizontal overflow`).toBeLessThanOrEqual(0);
      expect(r.h1, `${slug}: one H1`).toBe(1);
      expect(r.heroLoaded, `${slug}: hero photo`).toBe(true);
      expect(r.broken, `${slug}: broken images`).toEqual([]);
      expect(r.missingAlt, `${slug}: images without alt`).toBe(0);
    }
  });
}

test("SEO metadata and structured data are intact on every page", async ({ page }) => {
  test.setTimeout(90_000);
  for (const slug of SLUGS) {
    await openCountry(page, slug);
    const seo = await page.evaluate(() => {
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent || "{}"));
      return {
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
        robots: document.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "",
        types: ld.map((d) => d["@type"]),
        faqCount: ld.find((d) => d["@type"] === "FAQPage")?.mainEntity?.length ?? 0,
        crumbs: ld.find((d) => d["@type"] === "BreadcrumbList")?.itemListElement?.length ?? 0,
      };
    });
    expect(seo.title, slug).toMatch(/^Flights to .+ from the UK \| 123Flights$/);
    expect(seo.title.length, `${slug} title length`).toBeLessThanOrEqual(60);
    expect(seo.description.length, `${slug} description length`).toBeGreaterThanOrEqual(110);
    expect(seo.description.length, `${slug} description length`).toBeLessThanOrEqual(170);
    expect(seo.canonical, slug).toMatch(new RegExp(`/flights-to/${slug}$`));
    expect(seo.canonical, slug).not.toContain("localhost");
    expect(seo.robots, slug).toContain("index");
    expect(seo.types, slug).toEqual(expect.arrayContaining(["BreadcrumbList", "FAQPage"]));
    expect(seo.faqCount, slug).toBeGreaterThan(0);
    expect(seo.crumbs, slug).toBe(3);
  }
});

test("unknown country slugs return a real 404", async ({ request }) => {
  for (let i = 0; i < 2; i++) expect((await request.get("/flights-to/zz-not-a-country")).status()).toBe(404);
});

test("UAE destination routes and airport link retain the Dubai quote context", async ({ page }) => {
  await openCountry(page, "united-arab-emirates");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Flights to the UAE from the UK");
  await expect(page.locator("#fares li")).toHaveCount(2);
  await expect(page.locator("#fares li").filter({ hasText: "Direct" }).filter({ hasText: "Emirates" })).toHaveCount(2);
  const airports = page.locator("#airports");
  await expect(airports.getByRole("heading", { name: "Dubai International Airport" })).toBeVisible();
  await expect(airports.getByRole("img", { name: /Dubai International Airport Terminal 3/ })).toBeVisible();
  await airports.getByRole("button", { name: /Choose this airport/ }).click();
  await page.locator("#fares").getByRole("button", { name: /Select Manchester.*Dubai/ }).click();
  await expect(page).toHaveURL(/flights-to\/united-arab-emirates$/);
  await expect(page.locator('main select[name="from"]')).toHaveValue(/Manchester.*MAN/);
  await expect(page.locator('main select[name="to"]')).toHaveValue(/Dubai.*DXB/);
  await expect(page.locator("#flight-quote")).toContainText("Emirates selected");
});

test("quote CTAs carry the country's airport and every internal link resolves", async ({ page, request }) => {
  test.setTimeout(120_000);
  const checked = new Set<string>();
  for (const slug of SLUGS) {
    await openCountry(page, slug);
    const info = await page.evaluate(() => {
      const heroQuote = document.querySelector<HTMLAnchorElement>('[data-country-hero] a[href="#flight-quote"]')?.getAttribute("href") ?? "";
      const airportCodes = [...document.querySelectorAll("#airports li")].map((li) => li.textContent?.match(/UK\s*([A-Z]{3})/)?.[1]);
      const links = [...document.querySelectorAll<HTMLAnchorElement>('main a[href^="/"]')].map((a) => a.getAttribute("href")!);
      const destination = document.querySelector<HTMLSelectElement>('#flight-quote select[name="to"]')?.value;
      return { heroQuote, airportCodes, links, destination };
    });
    expect(info.heroQuote).toBe("#flight-quote");
    const code = info.destination?.match(/\(([A-Z]{3})\)/)?.[1];
    expect(code, `${slug}: form has an arrival airport`).toBeTruthy();
    expect(info.airportCodes, `${slug}: hero airport is one of the page's airports`).toContain(code);
    for (const href of info.links) {
      const path = href.split("#")[0];
      if (checked.has(path)) continue;
      checked.add(path);
      expect((await request.get(path)).status(), `${slug} → ${href}`).toBe(200);
    }
  }
});

test("arriving with an #anchor lands on that section", async ({ page }) => {
  for (const [width, hash] of [[1440, "#fares"], [1440, "#country-faqs"], [390, "#fares"], [390, "#guide"]] as const) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("about:blank"); // a real arrival from another page, not a same-document hash jump
    await openCountry(page, "nigeria", hash);
    await expect.poll(() => page.locator(hash).evaluate((el) => Math.round(el.getBoundingClientRect().top)), { message: `${width} ${hash}` }).toBeLessThan(140);
  }
});

test.describe("phones", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("routes stack on phones and related countries remain swipeable", async ({ page }) => {
    await openCountry(page, "nigeria");
    const routes = page.getByRole("list", { name: "Flights to Nigeria" });
    expect(await routes.evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(" ").length)).toBe(1);
    const related = page.getByRole("list", { name: "More flights to Africa" });
    await expect(related).toHaveAttribute("tabindex", "0");
    expect(await related.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  });

  test("sticky quote bar: hidden over the hero and closing band, shown in between, never under back-to-top", async ({ page }) => {
    await openCountry(page, "kenya");
    const bar = page.locator("[data-sticky-cta]");
    await expect(bar).toHaveAttribute("aria-hidden", "true");
    await page.locator("[data-country-hero]").evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().bottom + window.scrollY + 1));
    await expect(bar).toHaveAttribute("aria-hidden", "false");
    const heroHref = await page.locator('[data-country-hero] a[href="#flight-quote"]').first().getAttribute("href");
    await expect(bar.getByRole("link", { name: /Get a flight quote/ })).toHaveAttribute("href", heroHref!);
    // The back-to-top button is lifted above the bar.
    await page.waitForTimeout(400);
    const [b, t] = await Promise.all([bar.boundingBox(), page.locator(".scroll-top").boundingBox()]);
    if (b && t) expect(t.y + t.height).toBeLessThanOrEqual(b.y + 1);
    await page.locator("[data-hide-sticky-cta]").evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 200));
    await expect(bar).toHaveAttribute("aria-hidden", "true");
  });
});

test("keyboard: hero CTA reachable, guide tabs and FAQs operable", async ({ page }) => {
  await openCountry(page, "ghana");
  // Hero quote CTA is reachable by Tab.
  let reached = false;
  for (let i = 0; i < 40 && !reached; i++) {
    await page.keyboard.press("Tab");
    reached = await page.evaluate(() => !!document.activeElement?.closest("[data-country-hero]") && /#flight-quote/.test(document.activeElement?.getAttribute("href") ?? ""));
  }
  expect(reached).toBe(true);

  // Guide tabs: arrow keys move the selection (WAI-ARIA tabs).
  await page.getByText("More travel advice", { exact: true }).click();
  const tabs = page.locator("#guide").getByRole("tab");
  await tabs.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(tabs.nth(1)).toBeFocused();

  // FAQs: native <details>, toggled with Enter.
  const summary = page.locator("#country-faqs summary").nth(1);
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#country-faqs details").nth(1)).toHaveAttribute("open", "");
});
