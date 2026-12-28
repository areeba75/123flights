import { expect, test } from "@playwright/test";

test("changing routes preserves a one-way draft and submits on the destination page", async ({ page }) => {
  const sent: Record<string, unknown>[] = [];
  await page.route("**/api/enquiry", async route => {
    sent.push(route.request().postDataJSON());
    await route.fulfill({ json: { ok: true, delivered: true } });
  });
  await page.goto("/flights-to/ghana");
  const form = page.locator("#flight-quote form");
  const field = (name: string) => form.locator(`[name="${name}"]`);
  await form.getByText("One way").click();
  const depart = new Date(Date.now() + 35 * 86400000).toISOString().slice(0, 10);
  await field("depart").fill(depart);
  await field("adults").selectOption("3");
  await field("fullName").fill("E2E Tester");
  await field("email").fill("quote@example.invalid");
  await field("phone").fill("+44 7700 900123");
  await page.getByRole("button", { name: /Select London Gatwick.*Accra/ }).click();
  await expect(page).toHaveURL(/flights-to\/ghana$/);
  await expect(field("ret")).toBeDisabled();
  await expect(field("from")).toHaveValue(/LGW/);
  await expect(form).toContainText("Royal Air Maroc selected");
  await form.getByRole("button", { name: /Get my free quote/ }).click();
  await page.waitForURL("**/thank-you");
  expect(sent).toHaveLength(1);
  expect(sent[0]).toMatchObject({
    trip: "one-way", depart, adults: 3, from: "London Gatwick (LGW)", to: "Accra (ACC)",
    airline: "Royal Air Maroc", sourcePage: "/flights-to/ghana", email: "quote@example.invalid",
  });
  expect(sent[0].ret).toBeUndefined();
});

test("alternative cabin opens the flight dialog in place", async ({ page }) => {
  await page.goto("/flights/lhr-los-01");
  await page.locator('[aria-labelledby="cabins-title"]').getByRole("button", { name: /business/i }).click();
  await expect(page.getByRole("dialog")).toContainText(/Business/);
  await expect(page).toHaveURL(/\/flights\//);
});

test("mobile offer has a phone link and opens the quote dialog with motion reduced", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/flights/lhr-los-01");
  const bar = page.locator("[data-mobile-bar]");
  const call = bar.locator(".call-now");
  await expect(call).toHaveAttribute("href", /^tel:/);
  await expect(call).toHaveAttribute("data-ringing", "true");
  await expect(call.locator(".call-ping")).toHaveCSS("animation-name", "none");
  await expect(call.locator(".call-ring")).toHaveCSS("animation-name", "none");
  await bar.getByRole("button").click();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("destination planning panels and fare actions work independently", async ({ page }) => {
  await page.goto("/flights-to/kenya");
  const reasons = page.locator('[aria-labelledby="trip-reasons-title"]');
  await expect(reasons.getByRole("button", { name: "Safari" })).toHaveAttribute("aria-expanded", "true");
  const beach = reasons.getByRole("button", { name: "Beach breaks" });
  await beach.press("Enter");
  await expect(beach).toHaveAttribute("aria-expanded", "true");
  await expect(reasons.locator(".trip-copy:visible")).toContainText("Diani");
  await expect(reasons.getByRole("link", { name: /Plan this trip/ })).toHaveAttribute("href", "#flight-quote");
  const card = page.locator("#fares article").first();
  await expect(card.getByRole("link", { name: /Call us/ })).toHaveAttribute("href", /^tel:/);
  await card.getByRole("button", { name: /Select/ }).click();
  await expect(page.locator('#flight-quote [name="to"]')).toHaveValue(/NBO/);
  await expect(page.locator("#confidence-title")).toHaveText("Buy with confidence");
});
