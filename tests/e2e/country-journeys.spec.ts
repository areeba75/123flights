import { expect, test, type Page } from "@playwright/test";

/**
 * Separate journeys (8 Dec 2026): FLIGHT country pages (/flights-to/<slug>), HOLIDAY country pages
 * (/holidays/<slug>) and airline guides (/airline-deals/<slug>). Enquiries are intercepted in the
 * browser (page.route): nothing reaches the server or Resend.
 */
const SLUGS = [
  "nigeria", "ghana", "kenya", "south-africa", "ethiopia", "uganda", "tanzania", "zimbabwe",
  "egypt", "morocco", "united-arab-emirates", "pakistan", "india", "united-states", "canada", "thailand",
];

async function openHoliday(page: Page, slug: string) {
  const res = await page.goto(`/holidays/${slug}`, { waitUntil: "load" });
  await expect(page.locator("#holiday-faqs")).toBeVisible(); // streamed content revealed, not just attached
  return res;
}

const seoOf = (page: Page) =>
  page.evaluate(() => {
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent || "{}"));
    return {
      title: document.title,
      h1: [...document.querySelectorAll("h1")].map((h) => h.textContent?.trim() ?? ""),
      description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
      robots: document.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "",
      crumbs: (ld.find((d) => d["@type"] === "BreadcrumbList")?.itemListElement ?? []).map((i: { name: string }) => i.name),
      faqs: (ld.find((d) => d["@type"] === "FAQPage")?.mainEntity ?? []).map((q: { name: string }) => q.name),
      // The visible <main> (a streamed page can briefly hold the hidden loading skeleton too).
      text: [...document.querySelectorAll("main")].find((m) => m.getClientRects().length > 0)?.innerText ?? "",
    };
  });

test("holiday pages: unique SEO, own breadcrumb, no fares, every internal link resolves", async ({ page, request }) => {
  test.setTimeout(180_000);
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const checked = new Set<string>();
  for (const slug of SLUGS) {
    const res = await openHoliday(page, slug);
    expect(res?.status(), slug).toBe(200);
    const seo = await seoOf(page);
    expect(seo.h1, slug).toHaveLength(1);
    expect(seo.h1[0], slug).toMatch(/holidays$/);
    expect(seo.title, slug).toMatch(/Holidays.* \| 123Flights$/);
    expect(seo.title.length, `${slug} title length`).toBeLessThanOrEqual(60);
    expect(seo.description.length, `${slug} description`).toBeGreaterThanOrEqual(120);
    expect(seo.description.length, `${slug} description`).toBeLessThanOrEqual(160);
    expect(seo.canonical, slug).toMatch(new RegExp(`/holidays/${slug}$`));
    expect(seo.canonical, slug).not.toContain("localhost");
    expect(seo.robots, slug).toContain("index");
    expect(seo.crumbs, slug).toEqual(["Home", "Holidays & Destinations", expect.stringMatching(/holidays$/)]);
    expect(seo.faqs.length, slug).toBeGreaterThan(0);
    // No fares, prices or schedules on holiday pages.
    expect(seo.text, slug).not.toMatch(/£\s?\d/);
    titles.add(seo.title);
    descriptions.add(seo.description);
    const links = await page.locator('main a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    for (const href of links) {
      const path = href.split("#")[0];
      if (checked.has(path)) continue;
      checked.add(path);
      expect((await request.get(path, { maxRedirects: 0 })).status(), `${slug} → ${href}`).toBe(200);
    }
  }
  expect(titles.size).toBe(SLUGS.length);
  expect(descriptions.size).toBe(SLUGS.length);
});

test("flight and holiday pages for the same country are separate (Thailand)", async ({ page }) => {
  await page.goto("/flights-to/thailand", { waitUntil: "load" });
  await expect(page.locator("#country-faqs")).toBeVisible();
  const flights = await seoOf(page);
  await openHoliday(page, "thailand");
  const holiday = await seoOf(page);

  expect(flights.canonical).toMatch(/\/flights-to\/thailand$/);
  expect(holiday.canonical).toMatch(/\/holidays\/thailand$/);
  expect(flights.title).not.toBe(holiday.title);
  expect(flights.description).not.toBe(holiday.description);
  expect(flights.h1[0]).toMatch(/^Flights to Thailand/);
  expect(holiday.h1[0]).toBe("Thailand holidays");
  expect(flights.crumbs).toEqual(["Home", "Flights", "Flights to Thailand"]);
  // No shared FAQ questions (independent content).
  expect(flights.faqs.filter((q: string) => holiday.faqs.includes(q))).toEqual([]);
  // Holiday-only content lives on the holiday page; flight-only sections on the flight page.
  expect(holiday.text).toContain("Bangkok and the islands");
  expect(flights.text).not.toContain("Bangkok and the islands");
  await expect(page.locator("#airports, #fares, #guide")).toHaveCount(0);
  // Cross-links between the two journeys.
  await expect(page.locator('main a[href="/flights-to/thailand"]')).toHaveCount(1);
  await page.goto("/flights-to/thailand");
  await expect(page.locator('main a[href="/holidays/thailand"]')).toHaveCount(1);
});

test("old /destinations URLs redirect permanently in one hop; unknown slugs are real 404s", async ({ request }) => {
  const r = await request.get("/destinations/nigeria", { maxRedirects: 0 });
  expect(r.status()).toBe(308);
  expect(r.headers().location).toMatch(/\/flights-to\/nigeria$/);
  expect((await request.get(r.headers().location!, { maxRedirects: 0 })).status()).toBe(200);
  const hub = await request.get("/destinations", { maxRedirects: 0 });
  expect(hub.status()).toBe(308);
  expect(hub.headers().location).toMatch(/\/holidays$/);
  const holiday = await request.get("/holidays/destinations/united-arab-emirates?source=legacy", { maxRedirects: 0 });
  expect(holiday.status()).toBe(308);
  expect(holiday.headers().location).toBe("/holidays/united-arab-emirates?source=legacy");
  expect((await request.get(holiday.headers().location!, { maxRedirects: 0 })).status()).toBe(200);
  for (let i = 0; i < 2; i++) expect((await request.get("/holidays/zz-not-a-country")).status()).toBe(404);
});

test("sitemap lists both journeys and no redirecting URLs", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const slug of SLUGS) {
    expect(xml, slug).toContain(`/flights-to/${slug}</loc>`);
    expect(xml, slug).toContain(`/holidays/${slug}</loc>`);
  }
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locs.filter((l) => /\/destinations(\/|$)/.test(l))).toEqual([]);
});

test.describe("header navigation", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("Holidays & Destinations → holiday pages; Flights → flight pages; Airlines → airline guides", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const header = page.locator("header");

    await header.getByRole("button", { name: "Holidays & Destinations menu" }).click();
    await expect.poll(() => header.locator('a[href^="/holidays/"]:visible').count()).toBeGreaterThanOrEqual(SLUGS.length);
    await expect.poll(() => header.locator('a[href^="/flights-to/"]:visible').count()).toBe(0);
    await header.locator('a[href="/holidays/kenya"]:visible').first().click();
    await page.waitForURL("**/holidays/kenya");
    // Next 16 keeps the previous page in the DOM, hidden (React Activity): check the visible H1.
    await expect(page.locator("h1:visible")).toHaveText(/Kenya holidays/);

    await header.getByRole("button", { name: "Flights menu" }).click();
    await expect.poll(() => header.locator('a[href^="/flights-to/"]:visible').count()).toBeGreaterThan(0);
    await expect.poll(() => header.locator('a[href^="/holidays/"]:visible').count()).toBe(0); // holiday menu closed
    await header.locator('a[href^="/flights-to/"]:visible').first().click();
    await page.waitForURL("**/flights-to/**");
    // Next 16 keeps the previous page in the DOM, hidden (React Activity): check the visible H1.
    await expect(page.locator("h1:visible")).toHaveText(/^Flights to /);

    await header.getByRole("button", { name: "Airlines menu" }).click();
    await header.locator('a[href^="/airline-deals/"]:visible').first().click();
    await page.waitForURL("**/airline-deals/**");
  });
});

test("holiday form: destination preset, holiday API only, context sent", async ({ page }) => {
  const bodies: Record<string, unknown>[] = [];
  let flightCalls = 0;
  await page.route("**/api/enquiry", (r) => (flightCalls++, r.fulfill({ json: { ok: true, delivered: true } })));
  await page.route("**/api/holiday-enquiry", async (r) => {
    bodies.push(r.request().postDataJSON());
    await r.fulfill({ json: { ok: true, delivered: true } });
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openHoliday(page, "thailand");
  await page.waitForLoadState("networkidle");
  await page.locator("[data-country-hero]").getByRole("link", { name: /Plan my holiday/ }).click();
  const form = page.locator("#holiday-form form");
  await expect(form.locator('[name="destination"]')).toHaveValue("Thailand");

  await form.locator('[name="departureAirport"]').selectOption({ index: 1 });
  await form.locator('[name="depart"]').fill("2027-11-10");
  await form.locator('[name="duration"]').selectOption({ index: 2 });
  await form.getByRole("button", { name: /Plan my holiday/ }).click();
  await form.locator('[name="fullName"]').fill("E2E Holiday Tester");
  await form.locator('[name="email"]').fill("holiday@example.invalid");
  await form.locator('[name="phone"]').fill("+44 7700 900456");
  await form.locator('button[type="submit"]').click();
  await page.waitForURL("**/thank-you");
  expect(flightCalls).toBe(0);
  expect(bodies).toHaveLength(1);
  expect(bodies[0]).toMatchObject({ destination: "Thailand", sourcePage: "/holidays/thailand" });
});

test("flight page quote CTA keeps the flight workflow", async ({ page }) => {
  await page.goto("/flights-to/thailand");
  const href = await page.locator('[data-country-hero] a[href="#flight-quote"]').first().getAttribute("href");
  expect(href).toBe("#flight-quote");
  await expect(page.locator('#flight-quote select[name="to"]')).toHaveValue(/BKK/);
});

test("cached holiday and flight routes keep one H1 and restore the holiday draft", async ({ page }) => {
  const response = await openHoliday(page, "thailand");
  expect((await response!.text()).match(/<h1\b/gi)).toHaveLength(1);
  const hero = page.locator("main:visible [data-country-hero]");
  await expect(hero.locator("#holiday-form form")).toBeVisible();
  await expect(hero.locator(".call-now")).toHaveAttribute("href", /^tel:/);
  const destination = hero.locator('[name="destination"]');
  await expect(destination).toHaveValue("Thailand");
  await destination.fill("Thailand - Bangkok");
  await expect(destination).toHaveValue("Thailand - Bangkok");
  await hero.locator('a[href="/holidays"]').click();
  await expect(page.locator("h1")).toHaveText([/escape/]);
  await page.locator('main:visible a[href="/holidays/kenya"]:visible').first().click();
  await expect(page.locator("h1")).toHaveText(["Kenya holidays"]);
  await page.locator('main:visible a[href="/flights-to/kenya"]').click();
  await expect(page.locator("h1")).toHaveText(["Flights to Kenya from the UK"]);
  await page.goBack();
  await expect(page.locator("h1")).toHaveText(["Kenya holidays"]);
  await page.goBack();
  await expect(page.locator("h1")).toHaveText([/escape/]);
  await page.goBack();
  await expect(page.locator("h1")).toHaveText(["Thailand holidays"]);
  await expect(hero.locator('[name="destination"]')).toHaveValue("Thailand - Bangkok");
});
