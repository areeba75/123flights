import { expect, test } from "@playwright/test";

for (const width of [1440, 390]) {
  for (const trip of ["return", "one-way"]) {
    test(`homepage quote, ${trip} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 850 });
      const sent: Record<string, unknown>[] = [];
      await page.route("**/api/enquiry", async route => {
        sent.push(route.request().postDataJSON());
        await route.fulfill({ json: { ok: true, delivered: true } });
      });
      await page.goto("/");
      const form = page.locator("#enquiry form");
      const submit = form.getByRole("button", { name: /Get my free quote/ });
      await submit.click();
      await expect(form.locator('[aria-invalid="true"]').first()).toBeVisible();
      expect(sent).toHaveLength(0);
      const field = (name: string) => form.locator(`[name="${name}"]`);
      const date = (days: number) => new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
      const depart = date(42);
      const ret = date(49);
      await field("from").fill("Manchester (MAN)");
      await field("to").fill("Lagos (LOS)");
      await field("depart").fill(depart);
      await field("ret").fill(ret);
      await field("adults").selectOption("2");
      await field("cabin").selectOption("business");
      await field("fullName").fill("E2E Tester");
      await field("email").fill("e2e@example.invalid");
      await field("phone").fill("+44 7700 900123");
      await expect(field("marketingOptIn")).not.toBeChecked();
      if (trip === "one-way") {
        await form.getByText("One way", { exact: true }).click();
        await expect(field("ret")).toBeDisabled();
        await field("marketingOptIn").check();
      }
      await submit.click();
      await page.waitForURL("**/thank-you", { timeout: 15000 });
      expect(sent).toHaveLength(1);
      expect(sent[0]).toMatchObject({
        trip, depart, from: "Manchester (MAN)", to: "Lagos (LOS)", adults: 2,
        cabin: "business", marketingOptIn: trip === "one-way", sourcePage: "/",
      });
      expect(sent[0].ret).toBe(trip === "return" ? ret : undefined);
    });
  }
}

test("homepage fits phone, tablet and desktop widths with one fare per row", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const panel = page.locator('main [role="tabpanel"]:visible').first();
    await expect(panel.locator("article").first()).toBeVisible();
    expect(await panel.evaluate(el => [...el.querySelectorAll("article")].every(row => row.offsetWidth === el.clientWidth))).toBe(true);
  }
});
