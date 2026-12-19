import { readFileSync } from "node:fs";
import { join } from "node:path";

import { demoNews, expect, paths, test } from "./fixtures";

for (const path of [...paths, ...demoNews]) {
  for (const width of [375, 768, 1440]) {
    test(`${path} renders at ${width}px`, async ({ page }) => {
      const problems: string[] = [];
      page.on("console", (m) => {
        if (m.type() === "error") problems.push(m.text());
      });
      page.on("pageerror", (e) => problems.push(String(e)));
      page.on("response", (r) => {
        if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`);
      });
      await page.setViewportSize({ width, height: 900 });
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      // Scroll through so lazy images load, then check each one decoded.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 60));
        }
      });
      await page.waitForLoadState("networkidle");
      const broken = await page.evaluate(() =>
        [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
      );
      expect(broken).toEqual([]);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(0);
      expect(problems).toEqual([]);
    });
  }
}

test("titles and descriptions match docs/seo-metadata.json", async ({ request }) => {
  const raw = JSON.parse(readFileSync(join(__dirname, "../docs/seo-metadata.json"), "utf8"));
  const found: { path: string; title: string; description: string }[] = [];
  const walk = (o: unknown, key = "") => {
    if (!o || typeof o !== "object") return;
    const r = o as Record<string, unknown>;
    const title = r.title ?? r.metaTitle;
    const description = r.description ?? r.metaDescription;
    const path = r.path ?? r.url ?? r.route ?? r.slug ?? key;
    if (typeof title === "string" && typeof description === "string" && typeof path === "string" && /^(\/|https?:)/.test(path)) {
      found.push({ path: path.replace(/^https?:\/\/[^/]+/, "") || "/", title, description });
    }
    for (const [k, v] of Object.entries(r)) walk(v, k);
  };
  walk(raw);
  expect(found.length).toBeGreaterThanOrEqual(10);
  const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
  for (const f of found.filter((x) => paths.includes(x.path))) {
    const html = await (await request.get(f.path)).text();
    expect.soft(decode(html.match(/<title>([^<]*)/)![1]), f.path).toBe(f.title);
    expect.soft(decode(html.match(/<meta name="description" content="([^"]*)"/)![1]), f.path).toBe(f.description);
  }
});

test("canonical, robots, sitemap and JSON-LD", async ({ request }) => {
  const origin = "https://ranjanaindustries.com";
  for (const p of paths) {
    const html = await (await request.get(p)).text();
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
    expect.soft(canonical?.replace(/\/$/, ""), p).toBe((origin + p).replace(/\/$/, ""));
    expect.soft(html, p).not.toContain("noindex");
    const ld = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)];
    expect.soft(ld.length, p).toBeGreaterThan(0);
    for (const m of ld) JSON.parse(m[1]);
  }
  for (const p of demoNews) expect(await (await request.get(p)).text()).toContain("noindex");
  const locs = [...(await (await request.get("/sitemap.xml")).text()).matchAll(/<loc>([^<]*)/g)].map((m) =>
    m[1].replace(/\/$/, ""),
  );
  expect(locs.sort()).toEqual(paths.map((p) => (origin + p).replace(/\/$/, "")).sort());
  expect(await (await request.get("/robots.txt")).text()).toContain(`${origin}/sitemap.xml`);
});

test("unknown addresses return 404", async ({ request }) => {
  for (const p of ["/nope", "/products/nope", "/news/nope", "/career/nope"]) {
    expect((await request.get(p)).status(), p).toBe(404);
  }
});

test("every resized image the pages ask for exists", async ({ request }) => {
  const urls = new Set<string>();
  for (const p of [...paths, ...demoNews]) {
    const html = await (await request.get(p)).text();
    for (const m of html.matchAll(/\/_img\/[^\s"&,]+/g)) urls.add(m[0]);
  }
  expect(urls.size).toBeGreaterThan(50);
  for (const u of urls) expect.soft((await request.get(u)).status(), u).toBe(200);
});

test("every internal link works", async ({ page, request }) => {
  const links = new Set<string>();
  for (const p of [...paths, ...demoNews]) {
    await page.goto(p);
    for (const h of await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")!))) links.add(h);
  }
  for (const l of links) expect.soft((await request.get(l)).status(), l).toBe(200);
});

test("logos stay inside their tiles", async ({ page }) => {
  await page.goto("/");
  const spill = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLImageElement>("header a img, footer a img, section[aria-label='Major clients'] img")]
      .filter((i) => i.offsetWidth > 0)
      .map((i) => {
        const a = i.getBoundingClientRect();
        const b = i.parentElement!.getBoundingClientRect();
        return Math.max(b.top - a.top, a.bottom - b.bottom, b.left - a.left, a.right - b.right);
      }),
  );
  expect(spill.length).toBeGreaterThanOrEqual(5);
  expect(Math.max(...spill)).toBeLessThanOrEqual(0);
});

test("exactly one logo shows in the header at every width", async ({ page }) => {
  for (const width of [375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const logos = page.locator("header a[aria-label$='home']").filter({ visible: true });
    await expect(logos, `${width}px`).toHaveCount(1);
  }
});
