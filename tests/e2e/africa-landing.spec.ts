import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * Paid-ads landing page /flights-to-africa. Enquiries are intercepted in the browser (page.route): nothing reaches
 * the server or Resend. Analytics: a test dataLayer is created before load, so trackEvent() pushes into it.
 */
const PATH = "/flights-to-africa";
const form = (page: Page) => page.locator("#africa-quote form");

/** Creates window.dataLayer before any page script runs (trackEvent only pushes when it exists). */
async function withDataLayer(page: Page) {
  await page.addInitScript(() => {
    (window as unknown as { dataLayer: unknown[] }).dataLayer = [];
  });
}
const events = (page: Page) =>
  page.evaluate(() => ((window as unknown as { dataLayer: { event: string }[] }).dataLayer ?? []).map((e) => e.event));

async function fillValid(page: Page) {
  const f = form(page);
  await f.locator('[name="from"]').fill("London Heathrow (LHR)");
  await f.locator('[name="to"]').fill("Lagos (LOS)");
  await f.locator('[name="depart"]').fill("2027-07-20");
  await f.locator('[name="ret"]').fill("2027-08-10");
  await f.locator('[name="adults"]').selectOption("2");
  await f.locator('[name="children"]').selectOption("1");
  await f.locator('[name="infants"]').selectOption("1");
  await f.locator('[name="cabin"]').selectOption("premium-economy");
  await f.locator('[name="fullName"]').fill("E2E Africa Tester");
  await f.locator('[name="email"]').fill("africa@example.invalid");
  await f.locator('[name="phone"]').fill("+44 7700 900321");
  await f.getByText("Add travel requirements").click();
  await f.locator('[name="notes"]').fill("Two extra bags please");
}

for (const width of [390, 768, 1024, 1440]) {
  test(`renders cleanly at ${width}px (one H1, no overflow, images, axe)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const res = await page.goto(PATH, { waitUntil: "load" });
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(/Flights to Africa from the UK/);
    const r = await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
      await new Promise((r) => setTimeout(r, 400));
      const imgs = [...document.querySelectorAll<HTMLImageElement>("main img")];
      return {
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        broken: imgs.filter((i) => i.complete && i.naturalWidth === 0).length,
        noAlt: imgs.filter((i) => !i.hasAttribute("alt")).length,
      };
    });
    expect(r).toEqual({ overflow: 0, broken: 0, noAlt: 0 });
    await page.evaluate(() => window.scrollTo(0, 0));
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(" ")}`)).toEqual([]);
  });
}

test("SEO: title, description, canonical, Open Graph, JSON-LD, sitemap, redirect", async ({ page, request }) => {
  await page.goto(PATH);
  await expect(page).toHaveTitle("Flights to Africa from the UK | Flight Quotes | 123Flights");
  const seo = await page.evaluate(() => ({
    description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
    ogUrl: document.querySelector('meta[property="og:url"]')?.getAttribute("content") ?? "",
    ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute("content") ?? "",
    robots: document.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "",
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent || "{}")["@type"]),
  }));
  expect(seo.description).toMatch(/^Explore flights from the UK to Nigeria, Ghana, Kenya, South Africa/);
  expect(seo.canonical).toMatch(/\/flights-to-africa$/);
  expect(seo.canonical).not.toContain("localhost");
  expect(seo.ogUrl).toBe(seo.canonical);
  expect(seo.ogImage).toContain("cape-town");
  expect(seo.robots).toContain("index");
  expect(seo.ld).toEqual(expect.arrayContaining(["BreadcrumbList", "FAQPage"]));
  expect(await (await request.get("/sitemap.xml")).text()).toContain("/flights-to-africa</loc>");
  // Campaign URL /flight-to-africa serves the same page (no redirect), canonical to /flights-to-africa.
  const campaign = await request.get("/flight-to-africa", { maxRedirects: 0 });
  expect(campaign.status()).toBe(200);
  expect(await campaign.text()).toMatch(/<link rel="canonical" href="[^"]*\/flights-to-africa"/);
});

test("every destination card prefills the form and links to its country guide", async ({ page, request }) => {
  // Reduced motion → the prefill scrolls instantly, so the next click never lands on a moving page.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(PATH);
  await page.waitForLoadState("networkidle"); // hydrated: the links also prefill
  const cards = page.getByRole("list", { name: "Popular African destinations" }).locator("li");
  await expect(cards).toHaveCount(10);
  for (const [country, airport] of [["Nigeria", "Lagos (LOS)"], ["Ghana", "Accra (ACC)"], ["Kenya", "Nairobi (NBO)"], ["South Africa", "Johannesburg (JNB)"], ["Egypt", "Cairo (CAI)"]]) {
    await page.getByRole("link", { name: new RegExp("Get Flight Quote.*flights to " + country + "$") }).click();
    await expect(page.locator("#africa-quote")).toBeInViewport();
    await expect(form(page).locator('[name="to"]'), country).toHaveValue(new RegExp(airport.replace(/[()]/g, "\\$&")));
  }
  for (const href of await cards.locator('a[href^="/flights-to/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!))) {
    expect((await request.get(href)).status(), href).toBe(200);
  }
});

test("route explorer: chosen UK airport + destination prefill the form", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(PATH);
  await page.waitForLoadState("networkidle");
  const explorer = page.locator('[aria-labelledby="explorer-title"]');
  await expect(explorer.getByRole("button", { pressed: true })).toHaveCount(0);
  await expect(explorer.getByRole("list", { name: "African destinations" })).not.toContainText("LHR");
  await expect(explorer.getByRole("heading", { name: "Nairobi", exact: true })).toBeVisible();
  await explorer.getByRole("link", { name: /Request a quote.*flights to Nairobi/ }).click();
  await expect(form(page).locator('[name="from"]')).toHaveValue("");
  await expect(form(page).locator('[name="to"]')).toHaveValue(/Nairobi.*\(NBO\)/);
  await page.getByRole("button", { name: /^MAN Manchester/ }).click();
  await expect(page.getByRole("button", { name: /^MAN Manchester/ })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: /Request a quote.*Manchester to Nairobi/ }).click();
  await expect(form(page).locator('[name="from"]')).toHaveValue(/Manchester.*\(MAN\)/);
  await expect(form(page).locator('[name="to"]')).toHaveValue(/Nairobi.*\(NBO\)/);
  // No invented fares or schedules on the route cards.
  const text = await page.locator('[aria-labelledby="explorer-title"]').innerText();
  expect(text).not.toMatch(/£\d|\bdirect\b|\d+h\s?\d*m|nonstop/i);
});

test("validation: empty submit shows field errors and sends nothing", async ({ page }) => {
  const sent: unknown[] = [];
  await page.route("**/api/enquiry", (r) => (sent.push(1), r.fulfill({ json: { ok: true, delivered: true } })));
  await page.goto(PATH);
  await form(page).getByRole("button", { name: /Get my free quote/ }).click();
  const invalid = await form(page).locator('[aria-invalid="true"]').evaluateAll((els) => els.map((e) => e.getAttribute("name")));
  expect(invalid).toEqual(expect.arrayContaining(["from", "to", "depart", "fullName", "email", "phone"]));
  expect(sent).toHaveLength(0);
});

test("submission: full payload, attribution, conversion only after server success", async ({ page }) => {
  await withDataLayer(page);
  const bodies: Record<string, unknown>[] = [];
  await page.route("**/api/enquiry", async (r) => {
    bodies.push(r.request().postDataJSON());
    await r.fulfill({ json: { ok: true, delivered: true } });
  });
  await page.goto(`${PATH}?utm_source=google&utm_medium=cpc&utm_campaign=africa_q1&gclid=TEST-GCLID&fbclid=TEST-FBCLID&email=leak@example.invalid`);
  await fillValid(page);
  expect(await events(page)).toEqual(["africa_form_start"]); // fired once, on first interaction
  await form(page).getByRole("button", { name: /Get my free quote/ }).click();
  await page.waitForURL("**/thank-you");
  expect(bodies).toHaveLength(1);
  expect(bodies[0]).toMatchObject({
    from: "London Heathrow (LHR)", to: "Lagos (LOS)", trip: "return", depart: "2027-07-20", ret: "2027-08-10",
    adults: 2, children: 1, infants: 1, cabin: "premium-economy", notes: "Two extra bags please",
    sourcePage: "/flights-to-africa",
    utm: { utm_source: "google", utm_medium: "cpc", utm_campaign: "africa_q1", gclid: "TEST-GCLID", fbclid: "TEST-FBCLID" },
  });
  expect(JSON.stringify((bodies[0] as { utm: unknown }).utm)).not.toContain("leak@"); // personal data never captured
});

test("server error: no conversion event, message shown, input kept", async ({ page }) => {
  await withDataLayer(page);
  await page.route("**/api/enquiry", async (r) => {
    await r.fulfill({ status: 502, json: { ok: false, code: "SEND_FAILED", message: "We couldn't send your enquiry. Please try again." } });
  });
  await page.goto(PATH);
  await fillValid(page);
  await form(page).getByRole("button", { name: /Get my free quote/ }).click();
  await expect(form(page).getByRole("alert")).toContainText("couldn't send");
  await expect(form(page).locator('[name="fullName"]')).toHaveValue("E2E Africa Tester");
  await expect(form(page).locator('[name="to"]')).toHaveValue("Lagos (LOS)");
  expect(await events(page)).not.toContain("africa_quote_submit_success");
  await expect(page).toHaveURL(/flights-to-africa/);
});

test("double-click submits once", async ({ page }) => {
  let count = 0;
  await page.route("**/api/enquiry", async (r) => {
    count++;
    await new Promise((res) => setTimeout(res, 800));
    await r.fulfill({ json: { ok: true, delivered: true } });
  });
  await page.goto(PATH);
  await fillValid(page);
  await form(page).getByRole("button", { name: /Get my free quote/ }).dblclick();
  await page.waitForURL("**/thank-you");
  expect(count).toBe(1);
});

test("call links use the verified number and fire africa_call_click", async ({ page }) => {
  await withDataLayer(page);
  await page.goto(PATH);
  // Keep the browser from following tel: links.
  await page.evaluate(() => document.addEventListener("click", (e) => (e.target as Element).closest('a[href^="tel:"]') && e.preventDefault(), true));
  const call = page.getByRole("link", { name: /Speak to Our Travel Team/ });
  await expect(call).toHaveAttribute("href", "tel:+442071129093");
  await call.click();
  expect(await events(page)).toContain("africa_call_click");
});

test.describe("phones", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test("sticky quote bar hides over the hero and form, shows in between, hides at the closing band", async ({ page }) => {
    await page.goto(PATH);
    const bar = page.locator("[data-sticky-cta]");
    await expect(bar).toHaveAttribute("aria-hidden", "true");
    await page.locator('[aria-labelledby="explorer-title"]').evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY));
    await expect(bar).toHaveAttribute("aria-hidden", "false");
    await expect(bar.getByRole("link", { name: /Get a flight quote/ })).toHaveAttribute("href", "#africa-quote");
    await page.locator('[aria-labelledby="final-title"]').evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 200));
    await expect(bar).toHaveAttribute("aria-hidden", "true");
  });
});
