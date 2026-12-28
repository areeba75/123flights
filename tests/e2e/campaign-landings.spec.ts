import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * Paid-ads landing pages at the exact campaign URLs (8 Dec 2026): /ethiopian-airline, /flight-to-africa (serves the
 * Africa landing page, canonical /flights-to-africa) and /flights-to-caribbean. Enquiries are intercepted in the
 * browser (page.route), so nothing reaches the server or Resend. Analytics: a test dataLayer is created before load.
 */
const PAGES = [
  { path: "/ethiopian-airline", id: "ethiopian", formId: "ethiopian-quote", h1: /^Fly Ethiopian Airlines to Africa$/, canonical: "/ethiopian-airline", indexed: false },
  { path: "/flight-to-africa", id: "africa", formId: "africa-quote", h1: /^Flights to Africa from the UK$/, canonical: "/flights-to-africa", indexed: true },
  { path: "/flights-to-caribbean", id: "caribbean", formId: "caribbean-quote", h1: /^Flights to the Caribbean from the UK$/, canonical: "/flights-to-caribbean", indexed: true },
] as const;
const WIDTHS = [
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1440, 900],
] as const;
const AD_QUERY = "utm_source=google&utm_medium=cpc&utm_campaign=spring&utm_term=flights&utm_content=ad1&gclid=G-1&gbraid=B-1&wbraid=W-1&fbclid=F-1";
const AD_UTM = { utm_source: "google", utm_medium: "cpc", utm_campaign: "spring", utm_term: "flights", utm_content: "ad1", gclid: "G-1", gbraid: "B-1", wbraid: "W-1", fbclid: "F-1" };

const withDataLayer = (page: Page) =>
  page.addInitScript(() => {
    (window as unknown as { dataLayer: unknown[] }).dataLayer = [];
  });
const events = (page: Page) =>
  page.evaluate(() => ((window as unknown as { dataLayer: { event: string }[] }).dataLayer ?? []).map((e) => e.event));

async function fillRest(page: Page, formId: string) {
  const f = page.locator(`#${formId} form`);
  if (!(await f.locator('[name="from"]').inputValue())) await f.locator('[name="from"]').fill("London Heathrow (LHR)");
  await f.locator('[name="depart"]').fill("2027-07-20");
  await f.locator('[name="ret"]').fill("2027-08-10");
  await f.locator('[name="fullName"]').fill("E2E Campaign Tester");
  await f.locator('[name="email"]').fill("campaign@example.invalid");
  await f.locator('[name="phone"]').fill("+44 7700 900789");
}

for (const p of PAGES) {
  test.describe(p.path, () => {
    for (const [width, height] of WIDTHS) {
      test(`${width}px: form on the first screen, images, no overflow, no prices, performance`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        // Layout shift observer before any page script runs.
        await page.addInitScript(() => {
          (window as unknown as { __cls: number }).__cls = 0;
          new PerformanceObserver((l) => {
            for (const e of l.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) {
              if (!e.hadRecentInput) (window as unknown as { __cls: number }).__cls += e.value;
            }
          }).observe({ type: "layout-shift", buffered: true });
        });
        const res = await page.goto(p.path, { waitUntil: "load" });
        expect(res?.status()).toBe(200);
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("h1")).toHaveText(p.h1);
        // 15 Dec 2026: the hero's main button is the pulsing "Call us now" (the form follows within the first screen).
        await expect(page.locator("[data-country-hero]").getByRole("link", { name: /Call us now/ }).first()).toBeInViewport({ ratio: 1 });

        // The enquiry form starts within the first screen (the heading and first fields are visible without scrolling).
        const formTop = await page.locator(`#${p.formId}`).evaluate((el) => el.getBoundingClientRect().top);
        expect(formTop, "form top").toBeLessThan(height * 0.62);
        await expect(page.locator(`#${p.formId} form [name="from"]`)).toBeInViewport();

        // Hero photo is the LCP candidate: eager + high priority. Destination photos lazy-load.
        const hero = page.locator("[data-country-hero] img").first();
        await expect(hero).toHaveAttribute("fetchpriority", "high");
        expect(await hero.getAttribute("loading")).not.toBe("lazy");

        const r = await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 700) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 40));
          }
          await new Promise((r) => setTimeout(r, 500));
          const imgs = [...document.querySelectorAll<HTMLImageElement>("main img")];
          return {
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            broken: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc.slice(-50)),
            noAlt: imgs.filter((i) => !i.hasAttribute("alt")).length,
            prices: /£\s?\d/.test(document.querySelector("main")?.textContent ?? ""),
            cls: (window as unknown as { __cls: number }).__cls,
          };
        });
        expect(r.overflow, "horizontal overflow").toBeLessThanOrEqual(0);
        expect(r.broken, "broken images").toEqual([]);
        expect(r.noAlt, "images without alt").toBe(0);
        expect(r.prices, "no prices on campaign pages").toBe(false);
        expect(r.cls, "CLS").toBeLessThan(0.1);
      });
    }

    for (const width of [390, 1440]) {
      test(`${width}px: no axe WCAG 2.2 AA violations`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(p.path, { waitUntil: "load" });
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(" ")}`)).toEqual([]);
      });
    }

    test("SEO, exact campaign URL, trailing slash keeps every ad parameter, internal links resolve", async ({ page, request }) => {
      await page.goto(p.path);
      const seo = await page.evaluate(() => ({
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
        robots: document.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "",
        ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent || "{}")["@type"]),
        links: [...document.querySelectorAll<HTMLAnchorElement>('main a[href^="/"]')].map((a) => a.getAttribute("href")!),
      }));
      expect(seo.title.length).toBeLessThanOrEqual(60);
      expect(seo.description.length).toBeGreaterThanOrEqual(120);
      expect(seo.description.length).toBeLessThanOrEqual(170);
      expect(seo.canonical).toMatch(new RegExp(`${p.canonical}$`));
      expect(seo.canonical).not.toContain("localhost");
      expect(seo.robots).toContain(p.indexed ? "index" : "noindex");
      expect(seo.ld).toEqual(expect.arrayContaining(["BreadcrumbList", "FAQPage"]));
      if (p.path === "/flights-to-caribbean") expect(await (await request.get("/sitemap.xml")).text()).toContain(`${p.path}</loc>`);
      if (p.path === "/ethiopian-airline") expect(await (await request.get("/sitemap.xml")).text()).not.toContain(`${p.path}</loc>`);

      // The exact campaign path answers 200 (no redirect); with a trailing slash: ONE 308 hop, every parameter kept.
      expect((await request.get(`${p.path}?${AD_QUERY}`, { maxRedirects: 0 })).status()).toBe(200);
      const r = await request.get(`${p.path}/?${AD_QUERY}`, { maxRedirects: 0 });
      expect(r.status()).toBe(308);
      expect(r.headers().location).toBe(`${p.path}?${AD_QUERY}`);

      for (const href of new Set(seo.links.map((l) => l.split("#")[0]))) {
        expect((await request.get(href, { maxRedirects: 0 })).status(), href).toBe(200);
      }
    });

    test("destination card and route explorer fill the right fields", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(p.path);
      await page.waitForLoadState("networkidle");
      const f = page.locator(`#${p.formId} form`);
      const cards = page.locator("main section").filter({ has: page.locator("#dest-title") }).locator("ul[aria-label] > li");
      const count = await cards.count();
      expect(count).toBeGreaterThan(3);
      for (const i of [0, count - 1]) {
        const card = cards.nth(i);
        let code: string;
        if (p.id === "caribbean") code = i === 0 ? "BGI" : "SKB";
        else if (p.id === "ethiopian") {
          await expect(card.getByRole("heading")).toHaveText(i === 0 ? "Zanzibar" : "Harare");
          code = i === 0 ? "ZNZ" : "HRE";
        } else code = (await card.locator("span").filter({ hasText: /^[A-Z]{3}( · [A-Z]{3})*$/ }).first().innerText()).slice(0, 3);
        await card.getByRole("link", { name: /Get Flight Quote/ }).click();
        await expect(page.locator(`#${p.formId}`)).toBeInViewport();
        await expect(f.locator('[name="to"]')).toHaveValue(new RegExp(`\\(${code}\\)$`));
      }
      // Changing the origin and choosing a route should prefill both fields.
      const explorer = page.locator("section").filter({ has: page.locator("#explorer-title") });
      if (p.id === "caribbean") {
        const featured = page.getByRole("navigation", { name: "Popular Caribbean islands" });
        await expect(featured.locator("img")).toHaveCount(3);
        await featured.getByRole("link", { name: /Antigua/ }).click();
        await expect(f.locator('[name="to"]')).toHaveValue("Antigua (ANU)");
        await expect(explorer.getByRole("button", { pressed: true })).toHaveCount(0);
        await expect(explorer.getByRole("list", { name: "Caribbean destinations" })).not.toContainText(/\bLHR\b|\bBGI\b/);
        await expect(f.locator('[name="to"]')).toHaveAttribute("placeholder", "Barbados");
      }
      const origin = p.id === "ethiopian"
        ? explorer.getByRole("button", { name: "Manchester", exact: true })
        : explorer.getByRole("group").getByRole("button").nth(1);
      const originCode = p.id === "ethiopian" ? "MAN" : (await origin.locator("span").first().innerText()).trim();
      await origin.click();
      await expect(origin).toHaveAttribute("aria-pressed", "true");
      let destCode: string;
      if (p.id === "ethiopian") {
        await expect(explorer.getByRole("button", { name: "London Heathrow", exact: true })).toBeVisible();
        await expect(explorer).not.toContainText(/\b(?:LHR|MAN|ADD|ZNZ)\b/);
        await expect(f.locator('[name="to"]')).toHaveAttribute("placeholder", "Addis Ababa");
        const destination = explorer.getByRole("combobox", { name: "Flying to" });
        await destination.selectOption({ label: "Zanzibar" });
        await expect(explorer.locator('[aria-live="polite"]')).toContainText("Manchester to Zanzibar");
        await explorer.getByRole("link", { name: /Request a personalised quote/ }).click();
        destCode = "ZNZ";
      } else if (p.id === "africa") {
        const firstRoute = explorer.getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Lagos", exact: true }) });
        await firstRoute.getByRole("link", { name: /Request a quote/ }).click();
        destCode = "LOS";
      } else {
        const arrival = explorer.getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Kingston", exact: true }) });
        await arrival.getByRole("link", { name: /Request a quote/ }).click();
        destCode = "KIN";
      }
      await expect(f.locator('[name="from"]')).toHaveValue(new RegExp(`\\(${originCode}\\)$`));
      await expect(f.locator('[name="to"]')).toHaveValue(new RegExp(`\\(${destCode}\\)$`));
    });

    test("submission: campaign attribution, context, conversion event only after server success", async ({ page }) => {
      await withDataLayer(page);
      const bodies: Record<string, unknown>[] = [];
      await page.route("**/api/enquiry", async (route) => {
        bodies.push(route.request().postDataJSON());
        await route.fulfill({ json: { ok: true, delivered: true } });
      });
      await page.goto(`${p.path}?${AD_QUERY}&email=leak@example.invalid`);
      const f = page.locator(`#${p.formId} form`);
      await f.locator('[name="to"]').fill("Lagos (LOS)");
      await fillRest(page, p.formId);
      expect(await events(page)).toEqual([`${p.id}_form_start`]);
      if (p.id === "ethiopian") {
        await expect(f.getByLabel("Additional requirements")).toBeHidden();
        await f.getByText("Add travel requirements").click();
        await f.getByLabel("Additional requirements").fill("Flexible travel dates");
      }
      await f.getByRole("button", { name: /Get my free quote/ }).click();
      await page.waitForURL("**/thank-you");
      expect(bodies).toHaveLength(1);
      expect(bodies[0]).toMatchObject({ to: "Lagos (LOS)", sourcePage: p.path, utm: AD_UTM });
      expect(JSON.stringify(bodies[0].utm)).not.toContain("leak@"); // personal data never captured as attribution
      if (p.id === "ethiopian") expect(bodies[0]).toMatchObject({ airline: "Ethiopian Airlines", notes: "Flexible travel dates" });
      expect(await events(page)).toContain(`${p.id}_quote_submit_success`);
    });

    test("server error: message shown, input kept, no conversion event", async ({ page }) => {
      await withDataLayer(page);
      await page.route("**/api/enquiry", (route) =>
        route.fulfill({ status: 502, json: { ok: false, code: "SEND_FAILED", message: "We couldn't send your enquiry. Please try again." } }),
      );
      await page.goto(p.path);
      const f = page.locator(`#${p.formId} form`);
      await f.locator('[name="to"]').fill("Accra (ACC)");
      await fillRest(page, p.formId);
      await f.getByRole("button", { name: /Get my free quote/ }).click();
      await expect(f.getByRole("alert")).toContainText("couldn't send");
      await expect(f.locator('[name="fullName"]')).toHaveValue("E2E Campaign Tester");
      await expect(f.locator('[name="to"]')).toHaveValue("Accra (ACC)");
      expect(await events(page)).not.toContain(`${p.id}_quote_submit_success`);
      await expect(page).toHaveURL(new RegExp(p.path));
    });

    test("validation and duplicate prevention: empty submit sends nothing; a double-click sends once", async ({ page }) => {
      let count = 0;
      await page.route("**/api/enquiry", async (route) => {
        count++;
        await new Promise((r) => setTimeout(r, 800));
        await route.fulfill({ json: { ok: true, delivered: true } });
      });
      await page.goto(p.path);
      const f = page.locator(`#${p.formId} form`);
      await f.getByRole("button", { name: /Get my free quote/ }).click();
      expect(await f.locator('[aria-invalid="true"]').count()).toBeGreaterThan(3);
      expect(count).toBe(0);
      await f.locator('[name="to"]').fill("Lagos (LOS)");
      await fillRest(page, p.formId);
      await f.getByRole("button", { name: /Get my free quote/ }).dblclick();
      await page.waitForURL("**/thank-you");
      expect(count).toBe(1);
    });

    test("phone clicks use the verified number and fire the call event", async ({ page }) => {
      await withDataLayer(page);
      await page.goto(p.path);
      await page.evaluate(() => document.addEventListener("click", (e) => (e.target as Element).closest('a[href^="tel:"]') && e.preventDefault(), true));
      const call = page.locator("[data-country-hero]").getByRole("link", { name: /Call us now/ }).first();
      await expect(call).toHaveAttribute("href", "tel:+442071129093");
      await call.click();
      expect(await events(page)).toContain(`${p.id}_call_click`);
    });

    test("keyboard: hero call button is reachable by Tab; destination quote buttons are reachable", async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(p.path);
      let reached = false;
      for (let i = 0; i < 40 && !reached; i++) {
        await page.keyboard.press("Tab");
        reached = await page.evaluate(() => /Call us now/.test(document.activeElement?.textContent ?? ""));
      }
      expect(reached, "hero call CTA reachable by Tab").toBe(true);
      const btn = page.locator("main section").filter({ has: page.locator("#dest-title") }).getByRole("link", { name: /Get Flight Quote/ }).first();
      await btn.focus();
      await expect(btn).toBeFocused();
    });

    test.describe("phones", () => {
      test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
      test("call link in the hero, sticky quote bar after the form", async ({ page }) => {
        await page.goto(p.path);
        await expect(page.locator("[data-country-hero] a[href^='tel:']:visible").first()).toBeVisible();
        const bar = page.locator("[data-sticky-cta]");
        await expect(bar).toHaveAttribute("aria-hidden", "true");
        await page.locator("#explorer-title").evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY));
        await expect(bar).toHaveAttribute("aria-hidden", "false");
        await expect(bar.getByRole("link", { name: /Call us now/ })).toHaveAttribute("href", "tel:+442071129093");
      });
    });
  });
}

test("no misleading claims: Ethiopian independence note; nonstop claims only where the airline guides verify them", async ({ page }) => {
  await page.goto("/ethiopian-airline");
  const et = await page.locator("main").innerText();
  expect(et).toContain("independent UK travel agency, not Ethiopian Airlines");
  const ethiopianCards = page.locator('main ul[aria-label="Popular Ethiopian Airlines destinations"] > li');
  await expect(ethiopianCards).toHaveCount(8);
  await expect(ethiopianCards.locator("img")).toHaveCount(8);
  const galleryImages = await ethiopianCards.locator("img").evaluateAll((images) => images.map((image) => image.getAttribute("src")));
  expect(new Set(galleryImages).size).toBe(8);
  // Only Addis Ababa (LHR → ADD, "direct" in the sourced guide) is labelled nonstop.
  await expect(page.getByText("Nonstop from Heathrow", { exact: true })).toHaveCount(1);

  await page.goto("/flights-to-caribbean");
  // Only Barbados (Virgin Atlantic LHR → BGI, "direct" in the sourced guide) is labelled nonstop.
  await expect(page.getByText("Nonstop from Heathrow", { exact: true })).toHaveCount(1);
  await expect(page.locator("main section").filter({ has: page.locator("#dest-title") }).locator('li:has-text("Barbados")').getByText("Nonstop from Heathrow", { exact: true })).toHaveCount(1);
  // Photo credits are no longer printed on the page (14 Dec 2026): they live on /image-credits.
  for (const path of ["/ethiopian-airline", "/flight-to-africa", "/flights-to-caribbean"]) {
    await page.goto(path);
    const main = page.locator("main:visible");
    const confidence = main.locator('[aria-labelledby="confidence-title"]');
    await expect(confidence).toContainText("Buy with confidence");
    await expect(confidence).toContainText("Some flight-only bookings are excluded");
    await expect(confidence).toContainText("does not provide financial cover");
    const text = (await main.innerText()).replace(await confidence.innerText(), "");
    expect(text, path).not.toMatch(/\bbook now\b|\bbuy\b|instant booking|\breserve\b|£\s?\d|\d+h\s?\d*m\b|seats? left|cheapest|ATOL|IATA/i);
  }
});
