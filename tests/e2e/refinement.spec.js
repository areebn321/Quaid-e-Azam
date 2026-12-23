import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { searchIndex, searchArchive } from "../../src/data/search";
import { timeline, eventSources } from "../../src/data/timeline";
import { gallery } from "../../src/data/gallery";
import { journeyChapters, quotationRecords, speechRecords } from "../../src/data/journey";

const routes = ["/", "/journey", "/biography", "/timeline", "/movement", "/speeches", "/quotations", "/gallery", "/people", "/places", "/documents", "/sources", "/archive"];
const output = path.resolve("artifacts/screenshots/live-audit");
const origin = process.env.EXPECTED_SITE_ORIGIN || "https://quaideazam.vercel.app";
test.setTimeout(120_000);

test("metadata, source links, unique IDs and all internal archive targets", async ({ page, request }) => {
  const titles = new Set();
  const records = [];
  const ids = new Map();
  const links = new Set(searchIndex.map(record => record.href));
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /");
  expect(robots).toContain("Sitemap: " + origin + "/sitemap.xml");
  expect([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]).sort()).toEqual(routes.map(route => origin + route).sort());
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.locator("h1")).toHaveCount(1);
    const title = await page.title();
    expect(title).toContain("Jinnah Legacy");
    titles.add(title);
    const canonical = await page.locator("link[rel=canonical]").getAttribute("href");
    const ogUrl = await page.locator('meta[property="og:url"]').getAttribute("content");
    expect(new URL(canonical).href).toBe(origin + route);
    expect(new URL(ogUrl).href).toBe(origin + route);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index, follow/);
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(image.startsWith(origin + "/")).toBe(true);
    expect((await request.get(new URL(image).pathname)).ok()).toBeTruthy();
    const recordIds = await page.locator("[id]").evaluateAll(nodes => nodes.map(node => node.id));
    expect(recordIds.filter((key, i) => recordIds.indexOf(key) !== i), route).toEqual([]);
    records.push({ route, status: response.status(), title, canonical, ogUrl, image, ids: recordIds.length });
    ids.set(route, new Set(recordIds));
    for (const href of await page.locator("a[href]").evaluateAll(nodes => nodes
      .filter(node => node.origin === location.origin).map(node => node.pathname + node.hash))) links.add(href);
  }
  expect(titles.size).toBe(routes.length);
  for (const event of timeline) {
    const id = "event-" + event.year;
    await page.goto("/timeline#" + id);
    await expect(page.locator("#" + id)).toHaveCount(1);
    await expect(page.locator(".timeline-event-source a")).toHaveAttribute("href", eventSources[event.year].url);
    ids.get("/timeline").add(id);
    for (const href of await page.locator('.timeline-event a[href^="/"]').evaluateAll(nodes => nodes.map(node => node.getAttribute("href")))) links.add(href);
  }
  const unresolved = [...links].filter(href => {
    const [route, hash] = href.split("#");
    return !ids.has(route) || (hash && !ids.get(route).has(hash));
  });
  expect(unresolved).toEqual([]);
  fs.writeFileSync("artifacts/refinement-build.json", JSON.stringify({ origin, records, robots, internalLinks: [...links].sort(), searchRecords: searchIndex.length }, null, 2) + "\n");
  console.log(links.size, "unique internal links checked, including", searchIndex.length, "search records");
});

for (const [width, height] of [[1440,900], [1280,800], [768,1024], [390,844], [360,800]]) {
  test(`all routes at ${width}x${height} load images and fit the viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    let imageCount = 0;
    for (const route of routes) {
      await page.goto(route);
      const result = await page.evaluate(async () => {
        const images = [...document.images];
        images.forEach(image => { image.loading = "eager"; });
        await document.fonts.ready;
        await Promise.all(images.map(image => image.decode().catch(() => null)));
        return {
          count: images.length,
          missing: images.filter(image => !image.hasAttribute("alt") || !image.naturalWidth).map(image => image.currentSrc),
          overflow: document.documentElement.scrollWidth - innerWidth,
          hiddenCursor: [...document.querySelectorAll("body, a, input, button")].some(node => getComputedStyle(node).cursor === "none"),
          clipped: [...document.querySelectorAll("h1, h2, .archive-directory-links strong, .reading-copy")].filter(node => node.scrollWidth > node.clientWidth + 2 && node.clientWidth > 0).map(node => node.textContent.slice(0, 36)),
        };
      });
      imageCount += result.count;
      expect.soft(result.missing, route).toEqual([]);
      expect.soft(result.overflow, route).toBeLessThanOrEqual(0);
      expect.soft(result.hiddenCursor, route).toBe(false);
      expect.soft(result.clipped, route).toEqual([]);
      if (["/gallery", "/people", "/journey", "/archive", "/timeline"].includes(route) && [1440, 768, 390].includes(width)) {
        await page.screenshot({ path: path.join(output, `after-${route.slice(1)}-${width}x${height}.png`) });
      }
      if (route === "/timeline") {
        expect(await page.locator(".timeline-year-rail button").evaluateAll(buttons => buttons.every(button => {
          const bounds = button.getBoundingClientRect();
          const label = button.querySelector("span").getBoundingClientRect();
          return label.right <= bounds.right && label.bottom <= bounds.bottom;
        }))).toBe(true);
      }
      if (route === "/gallery" || route === "/people") {
        for (const name of ["Fatima Jinnah", "Liaquat Ali Khan"]) {
          const portrait = page.locator("article").filter({has:page.getByRole("heading", { name: new RegExp(name) })}).locator("img");
          await expect(portrait).toHaveCSS("object-fit", "contain");
          if (width === 390 && name === "Fatima Jinnah") {
            await portrait.evaluate(node => node.scrollIntoView({ block: "center" }));
            await page.screenshot({ path: path.join(output, `after-${route.slice(1)}-fatima-390x844.png`) });
          }
        }
      }
    }
    console.log(width, imageCount, "image elements checked");
  });
}

test("directory search, optional analytics and keyboard focus", async ({ page }) => {
  await page.addInitScript(() => {
    window.events = [];
    if (!localStorage.getItem("jinnah:last-visit-day")) localStorage.setItem("jinnah:last-visit-day", "2024-01-01");
    window.addEventListener("jinnah:analytics", event => window.events.push(event.detail));
  });
  await page.goto("/archive");
  await expect(page.locator(".archive-directory-links a")).toHaveCount(9);
  const search = page.getByRole("searchbox");
  await search.fill("test private contents");
  await search.press("Enter");
  await expect(page.locator(".archive-directory-empty")).toBeVisible();
  await search.fill("14 points");
  await search.press("Enter");
  const record = page.locator('.archive-directory-results a[href="/timeline#event-1929"]').first();
  await record.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#event-1929")).toBeInViewport();
  const events = await page.evaluate(() => window.events);
  expect(events.filter(item => item.event === "search_submit")).toHaveLength(2);
  expect(events.filter(item => item.event === "return_visit")).toHaveLength(1);
  expect(events.map(item => item.event)).toEqual(expect.arrayContaining(["search_zero_result","search_success","archive_open"]));
  expect(JSON.stringify(events)).not.toMatch(/14 points|private contents|2024-01-01/);
  const trigger = page.getByRole("button", { name: "Search the archive" });
  await trigger.click();
  await expect(page.getByRole("searchbox")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("button", { name: "Close search" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("button", { name: "Wazir Mansion" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Close search" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("journey records six distinct chapters and leads into the optional quiz", async ({ page }) => {
  await page.addInitScript(() => {
    window.events = [];
    window.addEventListener("jinnah:analytics", event => window.events.push(event.detail.event));
  });
  await page.goto("/journey#legacy");
  await expect(page.locator("#legacy")).toBeInViewport();
  await expect(page.locator(".journey-progress")).toHaveAttribute("aria-valuenow","6");
  expect(await page.evaluate(() => window.events)).not.toContain("journey_complete");
  for (const [index, chapter] of journeyChapters.entries()) {
    await page.locator(`.journey-chapter-nav a[href="#${chapter.id}"]`).click();
    await expect(page.locator(".journey-progress")).toHaveAttribute("aria-valuenow", String(index + 1));
    await expect(page.locator("#" + chapter.id + " h2")).toBeInViewport();
  }
  for (const [index, answer] of [1,1,0,1].entries()) await page.locator(`input[name="question-${index}"]`).nth(answer).check();
  await page.getByRole("button", { name: "Check answers" }).click();
  await expect(page.getByText("You answered 4 of 4 correctly.")).toBeVisible();
  await expect(page.locator(".journey-quiz-related a")).toHaveCount(4);
  const events = await page.evaluate(() => window.events);
  expect(events.filter(event => event === "chapter_open")).toHaveLength(6);
  expect(events.filter(event => event === "journey_complete")).toHaveLength(1);
  expect(events).toContain("quiz_complete");
});

test("timeline restores year and filter on history traversal without WebGL", async ({ page }) => {
  await page.addInitScript(() => { window.WebGLRenderingContext = undefined; window.WebGL2RenderingContext = undefined; });
  await page.goto("/timeline");
  const filter = page.getByLabel("Filter chronology");
  await filter.selectOption("Pakistan Movement");
  await expect(page).toHaveURL(/#event-1940$/);
  await page.getByRole("button", {name:"Next event"}).click();
  await expect(page).toHaveURL(/#event-1946$/);
  await page.goBack();
  await expect(filter).toHaveValue("Pakistan Movement");
  await page.goBack();
  await expect(filter).toHaveValue("All periods");
  await expect(page.locator("#event-1876")).toBeVisible();
  await page.goForward();
  await expect(page.locator("#event-1940")).toBeVisible();
  await expect(filter).toHaveValue("Pakistan Movement");
});

test("all dark theme routes pass the automated WCAG A and AA checks", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("theme", "dark"));
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveClass(/dark/);
    const scan = await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze();
    expect.soft(scan.violations.map(v => [v.id, v.nodes.length, v.nodes[0].target, v.nodes[0].failureSummary]), route).toEqual([]);
  }
});

test("each photograph, quotation and speech has a searchable sourced record", () => {
  for (const item of [...gallery,...quotationRecords,...speechRecords]) {
    expect(item.source).toMatch(/^https:\/\//);
    expect(searchArchive(item.title).some(result => result.href.endsWith("#" + item.id) || result.href.endsWith("#photo-" + item.id))).toBe(true);
  }
});

test("legacy chapter links and new movement anchors clear the sticky header", async ({ page }) => {
  await page.setViewportSize({width:390,height:844});
  for (const hash of ["hero","biography","timeline","movement","speeches","quotes","vision","gallery","places","archives","family","legacy","closing","sources"]) {
    await page.goto("/#" + hash);
    await expect(page).toHaveURL(new RegExp("/archive#" + hash + "$"));
    await expect(page.locator("#" + hash)).toBeInViewport();
  }
  for (const id of ["political-leadership","lucknow-pact-1916","fourteen-points","lahore-resolution","negotiations","independence-1947"]) {
    await page.goto("/movement#" + id);
    await expect(page.locator("#" + id + " h2")).toBeInViewport();
    expect((await page.locator("#" + id + " h2").boundingBox()).y).toBeGreaterThanOrEqual(64);
  }
});

test("mobile drawer, direct photo, keyboard controls, and return from related content", async ({ page }) => {
  await page.setViewportSize({width:360,height:800});
  await page.goto("/");
  await page.getByRole("button", {name:"Open navigation menu"}).click();
  await expect(page.locator(".nav-collections a")).toHaveCount(6);
  await page.getByRole("dialog").getByRole("link", {name:"People",exact:true}).click();
  await expect(page.locator("#fatima-jinnah")).toBeInViewport();
  await page.goto("/gallery#photo-fatima");
  await expect(page.getByRole("dialog").getByRole("heading")).toHaveText("Fatima Jinnah");
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("button", {name:"Next photograph"})).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.goto("/journey#movement");
  await expect(page.locator("#movement h2")).toBeInViewport();
  const position = await page.evaluate(() => window.scrollY);
  await page.locator('#movement a[href="/movement#lahore-resolution"]').click();
  await expect(page.locator("#lahore-resolution h2")).toBeInViewport();
  await page.goBack();
  await expect(page.locator("#movement h2")).toBeInViewport();
  await expect.poll(async () => Math.abs((await page.evaluate(() => window.scrollY)) - position)).toBeLessThan(10);
});

test("privacy preference disables measurement and visit storage", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "globalPrivacyControl", {value:true});
    window.events = [];
    window.addEventListener("jinnah:analytics", event => window.events.push(event.detail));
  });
  await page.goto("/timeline");
  await page.getByRole("button", { name:/1929 Fourteen Points/ }).click();
  await expect(page.locator("#event-1929")).toBeVisible();
  expect(await page.evaluate(() => window.events)).toEqual([]);
  expect(await page.evaluate(() => localStorage.getItem("jinnah:last-visit-day"))).toBeNull();
});

test("gallery and speech opens, source clicks and private properties", async ({ page }) => {
  await page.addInitScript(() => {
    window.events = [];
    window.addEventListener("jinnah:analytics", event => window.events.push(event.detail));
  });
  await page.goto("/gallery");
  await page.getByRole("button", {name:"Family",exact:true}).click();
  await expect(page.locator(".gallery-record")).toHaveCount(1);
  await page.locator(".gallery-record-image").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("button", {name:"Next photograph"})).toHaveCount(0);
  await page.keyboard.press("Escape");
  expect(await page.evaluate(() => window.events.filter(item => item.event === "gallery_open"))).toEqual([
    {event:"gallery_open", properties:{recordId:"fatima"}}
  ]);
  await page.goto("/speeches#constituent-assembly-1947");
  await expect.poll(() => page.evaluate(() => window.events.some(item => item.event === "speech_open"))).toBe(true);
  // Cancel only the external navigation so third-party sites are not contacted by the test.
  await page.evaluate(() => document.addEventListener("click", event => event.preventDefault(), { once:true }));
  await page.locator("#constituent-assembly-1947 a").first().click();
  expect(await page.evaluate(() => window.events.find(item => item.event === "source_open"))).toEqual({
    event:"source_open", properties:{recordId:"constituent-assembly-1947"}
  });
});
