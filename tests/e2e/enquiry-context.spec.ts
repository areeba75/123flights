import { expect, test, type Page } from "@playwright/test";

/**
 * Homepage hero / promo CTAs carry their context into the enquiry forms (src/data/trip-interests.ts).
 * Enquiry APIs are intercepted in the browser (page.route): nothing reaches the server or Resend.
 */

const quoteTo = (page: Page) => page.locator('main form [name="to"]').first();

/** Intercepts the enquiry endpoint, answers ok, and returns the submitted JSON body. */
async function captureEnquiry(page: Page, path: "/api/enquiry" | "/api/holiday-enquiry") {
  const bodies: Record<string, unknown>[] = [];
  await page.route(`**${path}`, async (route) => {
    bodies.push(route.request().postDataJSON());
    await route.fulfill({ json: { ok: true, delivered: true } });
  });
  return bodies;
}

async function fillContact(page: Page, scope = page.locator("main form").first()) {
  await scope.locator('[name="fullName"]').fill("E2E Tester");
  await scope.locator('[name="email"]').fill("e2e@example.invalid");
  await scope.locator('[name="phone"]').fill("+44 7700 900123");
}

test.describe("flight interests (quote form)", () => {
  for (const [id, label] of [
    ["paris-amsterdam", "Paris & Amsterdam"],
    ["rome-venice", "Rome & Venice"],
    ["barcelona-malaga", "Barcelona & Málaga"],
    ["florida-california", "Florida & California"],
  ] as const) {
    test(`${label}: full trip interest kept, editable, submitted`, async ({ page }) => {
      const sent = await captureEnquiry(page, "/api/enquiry");
      await page.goto(`/request-a-quote?interest=${id}`);
      await expect(quoteTo(page)).toHaveValue(label); // multi-city: no single airport guessed
      await expect(page.getByText(`Planning: ${label}`, { exact: false })).toBeVisible();

      const form = page.locator("main form").first();
      await form.locator('[name="from"]').fill("Manchester (MAN)");
      await form.locator('[name="depart"]').fill("2027-05-01");
      await form.locator('[name="ret"]').fill("2027-05-10");
      await fillContact(page);
      await form.getByRole("button", { name: /Get my free quote/ }).click();
      await page.waitForURL("**/thank-you");
      expect(sent).toHaveLength(1);
      expect(sent[0]).toMatchObject({ interest: id, to: label, from: "Manchester (MAN)", depart: "2027-05-01", ret: "2027-05-10" });
    });
  }

  test("destination stays editable after an interest prefill", async ({ page }) => {
    await page.goto("/request-a-quote?interest=rome-venice");
    await expect(quoteTo(page)).toHaveValue("Rome & Venice"); // form hydrated with the prefill
    await page.waitForLoadState("networkidle");
    await quoteTo(page).fill("Venice (VCE)");
    await expect(quoteTo(page)).toHaveValue("Venice (VCE)");
  });

  test("single-destination promos prefill the airport", async ({ page }) => {
    for (const [code, city] of [["BKK", "Bangkok"], ["DXB", "Dubai"], ["JFK", "New York"], ["YYZ", "Toronto"], ["NBO", "Nairobi"], ["LOS", "Lagos"], ["JNB", "Johannesburg"]]) {
      await page.goto(`/request-a-quote?to=${code}`);
      await expect(quoteTo(page), code).toHaveValue(new RegExp(`${city}.*\\(${code}\\)`));
    }
  });

  test("query handling: valid fields kept, explicit ?to= wins, unknown/holiday interests ignored", async ({ page }) => {
    await page.goto("/request-a-quote?interest=rome-venice&from=MAN&depart=2027-05-01&return=2027-05-10&cabin=business&travellers=2&trip=return");
    const form = page.locator("main form").first();
    await expect(quoteTo(page)).toHaveValue("Rome & Venice");
    await expect(form.locator('[name="from"]')).toHaveValue(/Manchester.*\(MAN\)/);
    await expect(form.locator('[name="depart"]')).toHaveValue("2027-05-01");
    await expect(form.locator('[name="ret"]')).toHaveValue("2027-05-10");
    await expect(form.locator('[name="cabin"]')).toHaveValue("business");
    await expect(form.locator('[name="adults"]')).toHaveValue("2");

    await page.goto("/request-a-quote?interest=rome-venice&to=LOS");
    await expect(quoteTo(page)).toHaveValue(/Lagos.*\(LOS\)/);

    for (const q of ["interest=bogus", "interest=maldives-honeymoon", "interest=%3Cscript%3E"]) {
      await page.goto(`/request-a-quote?${q}`);
      await expect(quoteTo(page), q).toHaveValue("");
      await expect(page.getByText("Planning:", { exact: false }), q).toHaveCount(0);
    }
  });

  test("validation still applies to a prefilled form (no request sent)", async ({ page }) => {
    const sent = await captureEnquiry(page, "/api/enquiry");
    await page.goto("/request-a-quote?interest=florida-california");
    const form = page.locator("main form").first();
    await form.getByRole("button", { name: /Get my free quote/ }).click();
    await expect(form.locator('[aria-invalid="true"]').first()).toBeVisible();
    const invalid = await form.locator('[aria-invalid="true"]').evaluateAll((els) => els.map((e) => e.getAttribute("name")));
    expect(invalid).toEqual(expect.arrayContaining(["from", "depart", "fullName", "email", "phone"]));
    expect(invalid).not.toContain("to"); // the prefilled interest is a valid destination
    expect(sent).toHaveLength(0);
    await expect(page).toHaveURL(/request-a-quote/);
  });
});

test.describe("holiday interests (holiday form)", () => {
  test("Maldives honeymoon: destination + honeymoon style preselected, submitted with the interest", async ({ page }) => {
    const sent = await captureEnquiry(page, "/api/holiday-enquiry");
    await page.goto("/holidays?interest=maldives-honeymoon#holiday-form");
    const form = page.locator("#holiday-form form");
    await expect(form.locator('[name="destination"]')).toHaveValue("Maldives");
    await expect(form.locator('[name="holidayStyle"]')).toHaveValue("Honeymoon holidays");
    await expect(page.locator("#holiday-form")).toBeInViewport();

    await form.locator('[name="departureAirport"]').selectOption({ index: 1 });
    await form.locator('[name="depart"]').fill("2027-06-01");
    await form.locator('[name="duration"]').selectOption({ index: 1 });
    await form.getByRole("button", { name: /Plan my holiday/ }).click();
    await fillContact(page, form);
    await form.getByRole("button", { name: /Send my holiday request/ }).click();
    await page.waitForURL("**/thank-you");
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({ interest: "maldives-honeymoon", destination: "Maldives", holidayStyle: "Honeymoon holidays" });
  });

  test("honeymoon CTA preselects the style only; fields stay editable", async ({ page }) => {
    await page.goto("/holidays?interest=honeymoon#holiday-form");
    const form = page.locator("#holiday-form form");
    await expect(form.locator('[name="holidayStyle"]')).toHaveValue("Honeymoon holidays");
    await expect(form.locator('[name="destination"]')).toHaveValue("");
    await form.locator('[name="holidayStyle"]').selectOption("Beach holidays");
    await expect(form.locator('[name="holidayStyle"]')).toHaveValue("Beach holidays");
  });

  test("Europe and USA & Canada CTAs prefill the region; flight interests are ignored here", async ({ page }) => {
    for (const [id, dest] of [["europe", "Europe"], ["usa-canada", "USA & Canada"], ["paris-amsterdam", ""], ["bogus", ""]]) {
      await page.goto(`/holidays?interest=${id}#holiday-form`);
      await expect(page.locator('#holiday-form form [name="destination"]'), id).toHaveValue(dest);
    }
  });
});

test.describe("Africa CTA", () => {
  test("opens /flights with the existing region filter on Africa", async ({ page }) => {
    await page.goto("/flights?region=Africa#all-fares");
    await expect(page.locator("#all-fares")).toBeInViewport();
    await expect(page.locator('nav[aria-label="Regions"] button[aria-pressed="true"]')).toContainText("Africa");
    // The region applies after hydration and other rows fade out (AnimatePresence, ~0.2 s): wait for the list to settle.
    const african = /Lagos|Abuja|Accra|Nairobi|Johannesburg|Cape Town/;
    await expect
      .poll(async () => {
        const labels = await page.locator("#all-fares article").evaluateAll((as) => as.map((a) => a.getAttribute("aria-label") ?? ""));
        return labels.length > 0 && labels.every((l) => african.test(l));
      })
      .toBe(true);
    // Unknown region values are ignored (all regions).
    await page.goto("/flights?region=Mars#all-fares");
    await expect(page.locator('nav[aria-label="Regions"] button[aria-pressed="true"]')).toContainText("All regions");
  });
});

test.describe("main hero CTAs land with their context", () => {
  test("each slide CTA opens the right form or filtered list", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Pause slideshow" }).click();
    const expected = [
      { slide: 1, check: async () => expect(page.locator('#holiday-form form [name="destination"]')).toHaveValue("Europe") },
      { slide: 2, check: async () => expect(page.locator('#holiday-form form [name="holidayStyle"]')).toHaveValue("Honeymoon holidays") },
      { slide: 3, check: async () => expect(page.locator('#holiday-form form [name="destination"]')).toHaveValue("USA & Canada") },
      { slide: 4, check: async () => expect(page.locator('nav[aria-label="Regions"] button[aria-pressed="true"]')).toContainText("Africa") },
    ];
    for (const { slide, check } of expected) {
      await page.goto("/");
      await page.getByRole("button", { name: "Pause slideshow" }).click();
      await page.getByRole("button", { name: new RegExp(`^Show slide ${slide}:`) }).click();
      await page.locator('[aria-roledescription="slide"][aria-hidden="false"] a').first().click();
      await page.waitForLoadState("load");
      await check();
    }
  });
});

test.describe("mobile prefills", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test("quote and holiday prefills work on a phone", async ({ page }) => {
    await page.goto("/request-a-quote?interest=rome-venice");
    await expect(quoteTo(page)).toHaveValue("Rome & Venice");
    await page.goto("/holidays?interest=maldives-honeymoon#holiday-form");
    await expect(page.locator('#holiday-form form [name="destination"]')).toHaveValue("Maldives");
    await expect(page.locator('#holiday-form form [name="holidayStyle"]')).toHaveValue("Honeymoon holidays");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  });
});
