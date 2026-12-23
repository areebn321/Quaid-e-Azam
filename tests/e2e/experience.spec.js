import fs from "node:fs";
import path from "node:path";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const screenshots = path.resolve("artifacts/screenshots");
const viewports = [
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1280x800", width: 1280, height: 800 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "390x844", width: 390, height: 844 },
  { name: "360x800", width: 360, height: 800 },
];

test("homepage is immediate and has no horizontal overflow at required viewports", async ({ page }) => {
  fs.mkdirSync(screenshots, { recursive: true });
  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /A life shaped by principle/ })).toBeVisible();
    await expect(page.getByRole("dialog", { name: /cinematic introduction/i })).toHaveCount(0);
    const cursorStyle = await page.locator("body").evaluate((element) => getComputedStyle(element).cursor);
    expect(cursorStyle).not.toBe("none");
    const dimensions = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    expect(dimensions.width, `horizontal overflow at ${viewport.name}`).toBeLessThanOrEqual(dimensions.viewport);
    await page.screenshot({ path: path.join(screenshots, `home-${viewport.name}.png`), fullPage: ["1440x900", "390x844"].includes(viewport.name) });
  }
});

test("archive routes render their own titles", async ({ page }) => {
  const routes = [
    ["/journey", "Six chapters in a life of public purpose."],
    ["/biography", "Biography"], ["/timeline", "A life in time."],
    ["/movement", "Pakistan Movement"], ["/speeches", "Speeches and Addresses"],
    ["/quotations", "Quotations"], ["/gallery", "Photographs"],
    ["/people", "People"], ["/places", "Historical Places"],
    ["/documents", "Historical Documents"], ["/sources", "Sources and Research Notes"],
    ["/archive", "Jinnah"],
  ];
  for (const [route, title] of routes) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1, name: new RegExp(title, "i") })).toBeVisible();
    if (["/journey", "/timeline", "/gallery", "/archive"].includes(route)) {
      await page.screenshot({ path: path.join(screenshots, `${route.slice(1)}-1440x900.png`), fullPage: route !== "/archive" });
    }
  }
});

test("journey, timeline, gallery, and archive fit tablet and mobile layouts", async ({ page }) => {
  for (const viewport of [
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 360, height: 800 },
  ]) {
    await page.setViewportSize(viewport);
    for (const route of ["/journey", "/timeline", "/gallery", "/archive"]) {
      await page.goto(route);
      const dimensions = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
      if (dimensions.width > dimensions.viewport) {
        const offenders = await page.evaluate(() => [...document.body.querySelectorAll("*")]
          .map((element) => ({ tag: element.tagName, className: typeof element.className === "string" ? element.className : "", id: element.id, right: Math.round(element.getBoundingClientRect().right), width: Math.round(element.getBoundingClientRect().width) }))
          .filter((element) => element.right > window.innerWidth + 1 && element.right < 1000)
          .sort((a, b) => b.right - a.right)
          .slice(0, 8));
        const ancestors = await page.evaluate(() => {
          let element = document.querySelector(".cinematic-gallery-track");
          const chain = [];
          while (element && chain.length < 8) {
            const style = getComputedStyle(element);
            const rect = element.getBoundingClientRect();
            chain.push({ tag: element.tagName, className: element.className, width: Math.round(rect.width), left: Math.round(rect.left), right: Math.round(rect.right), clientWidth: element.clientWidth, scrollWidth: element.scrollWidth, overflowX: style.overflowX, minWidth: style.minWidth });
            element = element.parentElement;
          }
          return chain;
        });
        const scrollContainers = await page.evaluate(() => [...document.querySelectorAll("main *")]
          .map((element) => ({ tag: element.tagName, className: typeof element.className === "string" ? element.className : "", id: element.id, clientWidth: element.clientWidth, scrollWidth: element.scrollWidth, overflowX: getComputedStyle(element).overflowX }))
          .filter((element) => element.scrollWidth > element.clientWidth + 1 && !["auto", "scroll", "hidden", "clip"].includes(element.overflowX))
          .slice(0, 15));
        console.log(`overflow detail ${route} ${viewport.width}px: ${JSON.stringify({ offenders, ancestors, scrollContainers })}`);
      }
      expect(dimensions.width, `horizontal overflow on ${route} at ${viewport.width}px`).toBeLessThanOrEqual(dimensions.viewport);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/timeline");
  await page.getByRole("button", { name: "Next event" }).click();
  await expect(page.getByRole("heading", { level: 2, name: "Education Begins" })).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.goto("/gallery");
  await page.getByRole("button", { name: /View record: Muhammad Ali Jinnah, 1945/ }).first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
});

test("search returns item-level results for required archive queries", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search the archive" }).click();
  const input = page.getByRole("searchbox", { name: /search events, people, places/i });
  const queries = [
    ["1929", "Fourteen Points"], ["Lahore Resolution", "Lahore Resolution"],
    ["Fatima Jinnah", "Fatima Jinnah"], ["Fourteen Points", "Fourteen Points"],
    ["Education", "Education"], ["11 August 1947", "Constituent Assembly"],
    ["Wazir Mansion", "Wazir Mansion"],
  ];
  for (const [query, expected] of queries) {
    await input.fill(query);
    await expect(page.getByRole("link", { name: new RegExp(expected, "i") }).first()).toBeVisible();
  }
  await input.fill("zz-no-such-historical-record");
  await expect(page.getByText(/no records match/i)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: /search the archive/i })).toHaveCount(0);
});

test("timeline selection, filters, deep links, and browser history work", async ({ page }) => {
  await page.goto("/timeline");
  await page.getByRole("button", { name: /1929 Fourteen Points/i }).click();
  await expect(page.getByRole("heading", { name: "Fourteen Points" })).toBeVisible();
  await expect(page).toHaveURL(/#event-1929$/);
  await page.getByRole("button", { name: "Next event" }).click();
  await expect(page.getByRole("heading", { name: "Return to Active Leadership" })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Fourteen Points" })).toBeVisible();
  await page.getByLabel("Filter chronology").selectOption("Pakistan Movement");
  await expect(page.getByRole("heading", { name: "Lahore Resolution" })).toBeVisible();
  await page.goto("/timeline#event-1940");
  await expect(page.getByRole("heading", { name: "Lahore Resolution" })).toBeVisible();
});

test("gallery lightbox supports keyboard navigation and restores focus", async ({ page }) => {
  await page.goto("/gallery");
  const opener = page.getByRole("button", { name: /View record: Muhammad Ali Jinnah, 1945/ }).first();
  await opener.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("heading", { name: "Fatima Jinnah" }).last()).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { name: /Muhammad Ali Jinnah, 1945/ }).last()).toBeVisible();
  await page.goForward();
  await expect(page.getByRole("heading", { name: "Fatima Jinnah" }).last()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test("preserved archive lightbox traps focus and restores its opener", async ({ page }) => {
  await page.goto("/archive#gallery");
  const opener = page.locator(".gallery-card").first();
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "Gallery lightbox" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close lightbox" })).toBeFocused();
  await dialog.getByRole("button", { name: "Previous image" }).focus();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "Next image" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test("journey chapters, quiz feedback, and reduced motion remain usable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/journey#movement");
  await expect(page.getByRole("heading", { name: "Leadership of the Pakistan Movement" })).toBeVisible();
  await page.goto("/");
  await page.locator('input[name="question-0"]').nth(1).check();
  await page.locator('input[name="question-1"]').nth(1).check();
  await page.locator('input[name="question-2"]').first().check();
  await page.locator('input[name="question-3"]').nth(1).check();
  await page.getByRole("button", { name: "Check answers" }).click();
  await expect(page.getByText("You answered 4 of 4 correctly.")).toBeVisible();
});

test("legacy root hash links are redirected to the preserved archive", async ({ page }) => {
  await page.goto("/#quotes");
  await expect(page).toHaveURL(/\/archive#quotes$/);
  await expect(page.getByRole("heading", { name: "Inspirational Quotations" })).toBeVisible();
});

test("mobile navigation, theme switching, and no-image-delay behavior work", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const menu = page.getByRole("dialog", { name: "Site navigation" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link", { name: "Timeline" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  const themeButton = page.getByRole("button", { name: /switch to (dark|light) theme/i });
  await themeButton.click();
  await expect(page.locator("html")).toHaveClass(/dark|light/);
  await page.reload();

  await page.route(/\.(png|jpe?g|webp)(\?|$)/i, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.continue();
  });
  const navigation = await page.goto("/", { waitUntil: "domcontentloaded" });
  expect(navigation?.ok()).toBeTruthy();
  await expect(page.getByRole("heading", { name: /A life shaped by principle/ })).toBeVisible();
  await page.unrouteAll();
});

test("engagement analytics omit raw search text", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    window.__jinnahEvents = [];
    window.addEventListener("jinnah:analytics", (event) => window.__jinnahEvents.push(event.detail));
  });
  await page.getByRole("button", { name: "Search the archive" }).click();
  await page.getByRole("searchbox").fill("Fatima Jinnah private test text");
  await page.keyboard.press("Enter");
  const events = await page.evaluate(() => window.__jinnahEvents);
  expect(events.some((event) => event.event === "search_submit")).toBeTruthy();
  expect(JSON.stringify(events)).not.toContain("private test text");
  expect(JSON.stringify(events)).not.toContain("Fatima Jinnah");
});

test("public routes have no automated WCAG 2.2 AA violations", async ({ page }) => {
  const routes = ["/", "/journey", "/timeline", "/biography", "/movement", "/speeches", "/quotations", "/gallery", "/people", "/places", "/documents", "/sources", "/archive"];
  for (const route of routes) {
    await page.goto(route);
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    if (result.violations.length) console.log(JSON.stringify(result.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })) })), null, 2));
    expect(result.violations.map(({ id, impact, description, nodes }) => ({ id, impact, description, count: nodes.length })), `axe violations on ${route}`).toEqual([]);
  }
});

test("primary routes load without browser console or failed-request errors", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => { if (message.type() === "error") errors.push(`console: ${message.text()}`); });
  page.on("requestfailed", (request) => {
    const failure = request.failure()?.errorText;
    if (failure && failure !== "net::ERR_ABORTED") errors.push(`request failed: ${request.url()} (${failure})`);
  });
  for (const route of ["/", "/journey", "/timeline", "/biography", "/speeches", "/quotations", "/gallery", "/places", "/documents", "/sources", "/archive"]) {
    await page.goto(route);
  }
  expect(errors).toEqual([]);
});
