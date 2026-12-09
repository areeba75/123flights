import { expect, test, type Page } from "@playwright/test";

/**
 * Homepage hero carousel + nested promo card (src/components/home/HeroBanners.tsx, HeroPromoCard.tsx).
 * Expected behaviour (client, 4 Dec 2026): one clock; promo offer every 4 s, main slide every 12 s (3 offers);
 * a slide change (automatic or manual) restarts the clock at the slide's first offer; auto-swipes for everyone
 * (no hover pause; reduced motion = no motion, still advances); pauses for keyboard focus inside the hero,
 * a hidden tab, or the pause button.
 *
 * Run: npm run build && npm run test:e2e   (see playwright.config.ts)
 */

const STEP_MS = 4000;
const SLIDE_MS = 12_000;
// Generous enough for a busy CI machine; a leftover (stale) timer would be off by 1.5 s or more.
const TOLERANCE_MS = 600;

type HeroState = { slide: number; offer: number; headline?: string; cta?: string | null; alt?: string; cardTitle?: string };

/** Active slide (dot aria-current), active offer (card progress aria-current) and what is visible. */
const readState = (page: Page) =>
  page.evaluate((): HeroState => {
    const hero = document.querySelector('[aria-roledescription="carousel"]')!;
    const dots = [...hero.querySelectorAll('button[aria-label^="Show slide"]')];
    const card = hero.querySelector('[aria-label="Featured offers"]');
    const bars = card ? [...card.querySelectorAll('button[aria-label^="Show offer"]')] : [];
    const activeSlide = hero.querySelector('[aria-roledescription="slide"][aria-hidden="false"]');
    const activeItem = card?.querySelector<HTMLElement>('[aria-roledescription="slide"][aria-hidden="false"]');
    return {
      slide: dots.findIndex((d) => d.getAttribute("aria-current") === "true"),
      offer: bars.findIndex((b) => b.getAttribute("aria-current") === "true"),
      headline: activeSlide?.querySelector("h2")?.textContent?.trim(),
      cta: activeSlide?.querySelector("a")?.getAttribute("href"),
      alt: [...hero.querySelectorAll("img")].find((i) => i.alt)?.alt,
      cardTitle: activeItem?.innerText.split("\n").filter(Boolean)[1],
    };
  });

const key = (s: HeroState) => `${s.slide}:${s.offer}`;

/**
 * Records every state change for `ms`, timestamped INSIDE the page (MutationObserver + performance.now()), so the
 * measured intervals are the carousel's own and not test-runner latency (polling over CDP drifts on busy machines).
 */
async function record(page: Page, ms: number) {
  return page.evaluate(async (ms) => {
    const hero = document.querySelector('[aria-roledescription="carousel"]')!;
    const read = () => {
      const dots = [...hero.querySelectorAll('button[aria-label^="Show slide"]')];
      const card = hero.querySelector('[aria-label="Featured offers"]');
      const bars = card ? [...card.querySelectorAll('button[aria-label^="Show offer"]')] : [];
      const activeItem = card?.querySelector<HTMLElement>('[aria-roledescription="slide"][aria-hidden="false"]');
      return {
        slide: dots.findIndex((d) => d.getAttribute("aria-current") === "true"),
        offer: bars.findIndex((b) => b.getAttribute("aria-current") === "true"),
        cardTitle: activeItem?.innerText.split("\n").filter(Boolean)[1],
      };
    };
    const t0 = performance.now();
    const events = [{ t: 0, ...read() }];
    const observer = new MutationObserver(() => {
      const s = read();
      const last = events[events.length - 1];
      if (s.slide !== last.slide || s.offer !== last.offer) events.push({ t: Math.round(performance.now() - t0), ...s });
    });
    observer.observe(hero, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-current", "aria-hidden"] });
    await new Promise((r) => setTimeout(r, ms));
    observer.disconnect();
    return events;
  }, ms);
}

/** Milliseconds from now until the hero state changes (or null within `max`). */
// Measured inside the page (MutationObserver + performance.now()), so runner latency can't skew it.
async function msUntilChange(page: Page, max = 6000): Promise<number | null> {
  return page.evaluate(async (max) => {
    const hero = document.querySelector('[aria-roledescription="carousel"]')!;
    const state = () =>
      [...hero.querySelectorAll('[aria-current="true"]')].map((el) => el.getAttribute("aria-label")).join("|");
    const start = state();
    const t0 = performance.now();
    return new Promise<number | null>((resolve) => {
      const observer = new MutationObserver(() => {
        if (state() !== start) {
          observer.disconnect();
          clearTimeout(timer);
          resolve(Math.round(performance.now() - t0));
        }
      });
      observer.observe(hero, { subtree: true, attributes: true, attributeFilter: ["aria-current"] });
      const timer = setTimeout(() => {
        observer.disconnect();
        resolve(null);
      }, max);
    });
  }, max);
}

/** Counts animation frames (over `ms`) in which two items of `selector` are visible at once. */
const overlapFrames = (page: Page, which: "card" | "copy", ms: number) =>
  page.evaluate(
    async ({ which, ms }) => {
      const hero = document.querySelector('[aria-roledescription="carousel"]')!;
      const card = hero.querySelector('[aria-label="Featured offers"]')!;
      const all = [...hero.querySelectorAll<HTMLElement>('[aria-roledescription="slide"]')];
      const items = which === "card" ? all.filter((g) => card.contains(g)) : all.filter((g) => !card.contains(g));
      const visible = (g: HTMLElement) => {
        const own = parseFloat(getComputedStyle(g).opacity);
        const h2 = g.querySelector("h2");
        return which === "copy" && h2 ? own * parseFloat(getComputedStyle(h2).opacity) : own;
      };
      const rect0 = card.getBoundingClientRect();
      let overlap = 0, frames = 0, moves = 0;
      const t0 = performance.now();
      await new Promise<void>((done) => {
        const f = () => {
          frames++;
          if (items.filter((i) => visible(i) > 0.05).length > 1) overlap++;
          const r = card.getBoundingClientRect();
          if (Math.abs(r.height - rect0.height) > 1 || Math.abs(r.top - rect0.top) > 1) moves++;
          if (performance.now() - t0 < ms) requestAnimationFrame(f);
          else done();
        };
        requestAnimationFrame(f);
      });
      return { overlap, frames, moves };
    },
    { which, ms },
  );

test.beforeEach(async ({ page }) => {
  await page.goto("/", { waitUntil: "load" });
  await expect(page.locator('[aria-roledescription="carousel"]').first()).toBeVisible();
});

test.describe("timing and sync", () => {
  test("offers every 4 s, slides every 12 s, card follows the active slide", async ({ page }) => {
    test.setTimeout(80_000);
    const ev = await record(page, 50_000);
    const steps = ev.slice(1).map((e, i) => ({ dt: e.t - ev[i].t, slideChanged: e.slide !== ev[i].slide, e }));
    // The first interval starts when recording began, not at a step: skip it.
    const offerSteps = steps.slice(1).filter((s) => !s.slideChanged).map((s) => s.dt);
    const slideTimes = steps.filter((s) => s.slideChanged).map((s) => s.e.t);
    const slideGaps = slideTimes.slice(1).map((t, i) => t - slideTimes[i]);

    expect(offerSteps.length).toBeGreaterThanOrEqual(6);
    for (const dt of offerSteps) expect(Math.abs(dt - STEP_MS)).toBeLessThan(TOLERANCE_MS);
    expect(slideGaps.length).toBeGreaterThanOrEqual(2);
    for (const gap of slideGaps) expect(Math.abs(gap - SLIDE_MS)).toBeLessThan(TOLERANCE_MS * 1.5);
    // A new slide always opens on its first offer.
    for (const s of steps.filter((x) => x.slideChanged)) expect(s.e.offer).toBe(0);

    // Every slide seen, each with 3 distinct offers of its own.
    const bySlide = new Map<number, Set<string | undefined>>();
    for (const e of ev) bySlide.set(e.slide, (bySlide.get(e.slide) ?? new Set()).add(e.cardTitle));
    expect(bySlide.size).toBe(4);
    for (const offers of bySlide.values()) expect(offers.size).toBe(3);
  });

  test("each background matches its heading, CTA and offers", async ({ page }) => {
    await page.getByRole("button", { name: "Pause slideshow" }).click();
    const expected = [
      { alt: /European scenes/, headline: /Explore Europe/, cta: "/holidays?interest=europe#holiday-form", offer: /Paris & Amsterdam/ },
      { alt: /couple watching the sunset/, headline: /Fall in love/, cta: "/holidays?interest=honeymoon#holiday-form", offer: /Maldives/ },
      { alt: /canoeing on a turquoise mountain lake/, headline: /USA/, cta: "/holidays?interest=usa-canada#holiday-form", offer: /New York/ },
      { alt: /elephants, giraffes and zebras/, headline: /Closer to home/, cta: "/flights?region=Africa#all-fares", offer: /Nairobi/ },
    ];
    for (const [i, want] of expected.entries()) {
      await page.getByRole("button", { name: new RegExp(`^Show slide ${i + 1}:`) }).click();
      await page.waitForTimeout(250);
      const s = await readState(page);
      expect(s.alt).toMatch(want.alt);
      expect(s.headline).toMatch(want.headline);
      expect(s.cta).toBe(want.cta);
      expect(s.cardTitle).toMatch(want.offer);
    }
  });
});

test.describe("manual navigation", () => {
  test("next/previous/dots switch at once and restart the clock (no stale timers)", async ({ page }) => {
    await page.waitForTimeout(2500); // mid-way through the first offer
    await page.getByRole("button", { name: "Next slide" }).click();
    expect(await readState(page)).toMatchObject({ slide: 1, offer: 0 });
    // A stale timer would fire ~1.5 s after the click; the restarted clock fires ~4 s after it.
    const first = await msUntilChange(page);
    expect(first).not.toBeNull();
    expect(Math.abs(first! - STEP_MS)).toBeLessThan(TOLERANCE_MS);

    await page.getByRole("button", { name: "Previous slide" }).click();
    await page.getByRole("button", { name: "Previous slide" }).click();
    expect(await readState(page)).toMatchObject({ slide: 3, offer: 0 }); // wraps backwards
    await page.getByRole("button", { name: /^Show slide 2:/ }).click();
    expect((await readState(page)).slide).toBe(1);

    for (let i = 0; i < 6; i++) await page.getByRole("button", { name: "Next slide" }).click();
    const afterBurst = await msUntilChange(page);
    expect(Math.abs(afterBurst! - STEP_MS)).toBeLessThan(TOLERANCE_MS); // still exactly one timer

    await page.locator('[aria-label="Featured offers"]').getByRole("button", { name: /^Show offer 3 of/ }).click();
    expect((await readState(page)).offer).toBe(2);
  });
});

test.describe("transitions", () => {
  test("promo card: offers never overlap and the container stays put", async ({ page }) => {
    const r = await overlapFrames(page, "card", 9000);
    expect(r.overlap, `${r.overlap}/${r.frames} frames`).toBe(0);
    expect(r.moves).toBe(0);
  });

  test("slide copy never overlaps (manual and automatic change)", async ({ page }) => {
    test.setTimeout(40_000);
    const manual = overlapFrames(page, "copy", 1600);
    await page.getByRole("button", { name: "Next slide" }).click();
    expect((await manual).overlap).toBe(0);
    await page.waitForTimeout(SLIDE_MS - 1600 - 400); // just before the automatic change
    expect((await overlapFrames(page, "copy", 1600)).overlap).toBe(0);
    await page.waitForTimeout(800);
    expect((await readState(page)).slide).toBe(2);
  });
});

test.describe("pause and resume", () => {
  test("pause button, keyboard focus and hidden tab pause; hover does not", async ({ page }) => {
    test.setTimeout(60_000);
    await page.getByRole("button", { name: "Pause slideshow" }).click();
    const paused = await readState(page);
    await page.waitForTimeout(9000);
    expect(key(await readState(page))).toBe(key(paused));
    await page.getByRole("button", { name: "Play slideshow" }).click();
    expect(Math.abs((await msUntilChange(page))! - STEP_MS)).toBeLessThan(TOLERANCE_MS);

    await page.locator('[aria-label="Featured offers"]').hover();
    expect(await msUntilChange(page, 4800)).not.toBeNull(); // client: no hover pause

    await page.getByRole("button", { name: "Next slide" }).focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab"); // keyboard focus → :focus-visible
    expect(await msUntilChange(page, 5000)).toBeNull();
    await page.locator("footer a").first().focus();
    expect(await msUntilChange(page, 4800)).not.toBeNull();

    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(await msUntilChange(page, 5000)).toBeNull();
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("no zoom or slide motion; still advances; pause available", async ({ page }) => {
    const zoom = await page.evaluate(() => {
      const img = document.querySelector(".banner-zoom");
      return img ? getComputedStyle(img).animationName : "none";
    });
    expect(zoom).toBe("none");
    const slideTransition = await page.locator('[aria-roledescription="slide"]').first().evaluate((el) => parseFloat(getComputedStyle(el).transitionDuration));
    expect(slideTransition).toBeLessThan(0.01);
    expect(await msUntilChange(page, 5000)).not.toBeNull();
    await expect(page.getByRole("button", { name: "Pause slideshow" })).toBeVisible();
  });
});

test.describe("links and loading", () => {
  test("every hero and promo CTA resolves", async ({ page, request }) => {
    // The card renders only the active slide's offers: visit each slide and collect its links.
    await page.getByRole("button", { name: "Pause slideshow" }).click();
    const hrefs = new Set<string>();
    for (let i = 1; i <= 4; i++) {
      await page.getByRole("button", { name: new RegExp(`^Show slide ${i}:`) }).click();
      const found = await page
        .locator('[aria-roledescription="carousel"]')
        .first()
        .locator("a[href]")
        .evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
      found.forEach((h) => hrefs.add(h));
    }
    expect(hrefs.size).toBeGreaterThanOrEqual(10);
    for (const href of hrefs) expect((await request.get(href)).status(), href).toBe(200);
  });

  test("only the first slide photo loads before the load event", async ({ browser }) => {
    // Fresh page: the beforeEach page's own deferred photo requests must not leak into this measurement.
    const page = await browser.newPage();
    const hero: { name: string; t: number }[] = [];
    page.on("request", (r) => {
      const m = decodeURIComponent(r.url()).match(/\/hero\/([a-z-]+)\./);
      if (m) hero.push({ name: m[1], t: Date.now() });
    });
    let loadAt = 0;
    page.on("load", () => (loadAt = Date.now()));
    await page.goto("/", { waitUntil: "load" });
    const before = hero.filter((r) => r.t <= loadAt).map((r) => r.name);
    expect(before).toEqual(["europe-desktop"]);
    await expect.poll(
      () => hero.filter((r) => r.t > loadAt).map((r) => r.name).sort(),
      { message: "All deferred slide images are requested after page load" },
    ).toEqual(["africa-desktop", "honeymoon-desktop", "north-america-desktop"]);
    const lcp = page.locator('[aria-roledescription="carousel"] img').first();
    await expect(lcp).toHaveAttribute("loading", "eager");
    await expect(lcp).toHaveAttribute("fetchpriority", "high");
    await page.close();
  });
});

for (const [name, width, height] of [["tablet", 820, 1180], ["mobile", 390, 844]] as const) {
  test.describe(name, () => {
    test.use({ viewport: { width, height }, hasTouch: true, isMobile: name === "mobile" });
    test("usable: no horizontal scroll, compact offer row, swipe", async ({ page }) => {
      await page.waitForTimeout(1200); // offer row entrance animation
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await expect(page.locator('[aria-label="Featured offers"]')).toBeHidden();
      await expect(page.locator('[aria-roledescription="carousel"] .lg\\:hidden a:not([aria-hidden="true"])').first()).toBeVisible();
      const before = (await readState(page)).slide;
      await page.evaluate(() => {
        const hero = document.querySelector('[aria-roledescription="carousel"]')!;
        const t = (x: number) => new Touch({ identifier: 1, target: hero, clientX: x, clientY: 300 });
        hero.dispatchEvent(new TouchEvent("touchstart", { touches: [t(320)], changedTouches: [t(320)], bubbles: true }));
        hero.dispatchEvent(new TouchEvent("touchend", { touches: [], changedTouches: [t(120)], bubbles: true }));
      });
      expect((await readState(page)).slide).toBe((before + 1) % 4);
    });
  });
}

test.describe("CTA destination context", () => {
  test("honeymoon CTA scrolls to the holiday form", async ({ page }) => {
    await page.goto("/holidays?interest=honeymoon#holiday-form", { waitUntil: "load" });
    await page.waitForTimeout(600);
    const form = page.locator("#holiday-form");
    await expect(form).toBeInViewport();
    const box = await form.boundingBox();
    const headerBottom = await page.locator("header").first().evaluate((h) => h.getBoundingClientRect().bottom);
    expect(box!.y).toBeGreaterThanOrEqual(headerBottom - 1); // not hidden under the sticky header
    await expect(form.locator('[name="destination"]')).toBeVisible();
  });
  // Destination / trip-interest prefills: see enquiry-context.spec.ts.
});
