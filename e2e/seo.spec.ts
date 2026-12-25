import { demoNews, expect, paths, test } from "./fixtures";

const origin = "https://ranjanaindustries.com";
const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
const meta = (html: string, key: string) =>
  decode(html.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`))?.[1] ?? "");

const pageType: Record<string, string> = {
  "/about": "AboutPage",
  "/contact": "ContactPage",
  "/products": "CollectionPage",
  "/news": "CollectionPage",
  "/products/base-oil": "ItemPage",
  "/products/lubricants": "ItemPage",
  "/products/grease": "ItemPage",
};

test("titles and descriptions are unique, sized and repeated in social tags", async ({ request }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const p of paths) {
    const html = await (await request.get(p)).text();
    const title = decode(html.match(/<title>([^<]*)/)![1]);
    const description = meta(html, "description");
    titles.add(title);
    descriptions.add(description);
    expect.soft(title.length, `${p} title`).toBeLessThanOrEqual(65);
    expect.soft(description.length, `${p} description`).toBeGreaterThanOrEqual(100);
    expect.soft(description.length, `${p} description`).toBeLessThanOrEqual(160);
    expect.soft(meta(html, "og:title"), p).toBe(title);
    expect.soft(meta(html, "og:description"), p).toBe(description);
    expect.soft(meta(html, "og:url").replace(/\/$/, ""), p).toBe((origin + p).replace(/\/$/, ""));
    expect.soft(meta(html, "og:type"), p).toBe("website");
    expect.soft(meta(html, "og:site_name"), p).toBe("Ranjana Group of Industries");
    expect.soft(meta(html, "twitter:card"), p).toBe("summary_large_image");
    expect.soft(meta(html, "keywords"), `${p} keywords`).not.toBe("");
  }
  expect(titles.size).toBe(paths.length);
  expect(descriptions.size).toBe(paths.length);
});

test("share images exist and are 1200x630 JPEGs", async ({ request, page }) => {
  const images = new Set<string>();
  for (const p of paths) images.add(meta(await (await request.get(p)).text(), "og:image"));
  expect(images.size).toBe(14); // 13 page images + the default (home, legal)
  await page.goto("/");
  for (const url of images) {
    const local = url.replace(origin, "");
    const res = await request.get(local);
    expect.soft(res.status(), url).toBe(200);
    expect.soft(res.headers()["content-type"], url).toContain("image/jpeg");
    expect.soft((await res.body()).length, url).toBeLessThan(300_000);
    const size = await page.evaluate(async (src) => {
      const i = new Image();
      i.src = src;
      await i.decode();
      return [i.naturalWidth, i.naturalHeight];
    }, local);
    expect.soft(size, url).toEqual([1200, 630]);
  }
});

test("structured data has the right types and no dangling ids", async ({ request }) => {
  for (const p of paths) {
    const html = await (await request.get(p)).text();
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)];
    expect.soft(blocks.length, p).toBe(1);
    const graph = JSON.parse(blocks[0][1])["@graph"] as Record<string, unknown>[];
    const types = graph.flatMap((n) => n["@type"] as string | string[]);
    expect.soft(types, p).toContain("Organization");
    expect.soft(types, p).toContain("WebSite");
    expect.soft(types, p).toContain(pageType[p] ?? "WebPage");
    expect.soft(types.includes("BreadcrumbList"), p).toBe(p !== "/");
    expect.soft(types.includes("Product"), p).toBe(p.startsWith("/products/"));
    const ids = new Set(graph.map((n) => n["@id"]));
    expect.soft(ids.size, p).toBe(graph.length);
    const refs = [...JSON.stringify(graph).matchAll(/\{"@id":"([^"]+)"\}/g)].map((m) => m[1]);
    for (const r of refs) expect.soft(ids.has(r), `${p} -> ${r}`).toBe(true);
    for (const banned of ["aggregateRating", "offers", "review", "price"]) {
      expect.soft(JSON.stringify(graph), p).not.toContain(`"${banned}"`);
    }
  }
});

test("headings never skip a level and images have alt attributes", async ({ page }) => {
  for (const p of [...paths, ...demoNews]) {
    await page.goto(p);
    const found = await page.evaluate(() => ({
      levels: [...document.querySelectorAll("main :is(h1,h2,h3,h4,h5,h6)")].map((h) => Number(h.tagName[1])),
      noAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
    }));
    expect.soft(found.levels[0], p).toBe(1);
    found.levels.forEach((l, i) => {
      if (i) expect.soft(l - found.levels[i - 1], `${p}: ${found.levels}`).toBeLessThanOrEqual(1);
    });
    expect.soft(found.noAlt, p).toBe(0);
  }
});

/** Removed from every menu by the business (commit 5b612e1) until real content exists. */
const unlinked = ["/industries", "/news"];

test("every page except the known unlinked ones is linked from another page", async ({ page }) => {
  const linked = new Set<string>();
  for (const from of paths) {
    await page.goto(from);
    const hrefs = await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    for (const h of hrefs) {
      const to = h.split(/[?#]/)[0];
      if (to !== from) linked.add(to);
    }
  }
  expect(paths.filter((p) => !linked.has(p))).toEqual(unlinked);
});

test("sitemap has a valid last change date for every page", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const dates = [...xml.matchAll(/<lastmod>([^<]*)/g)].map((m) => m[1]);
  expect(dates).toHaveLength(paths.length);
  for (const d of dates) expect(Date.parse(d)).toBeLessThanOrEqual(Date.now());
});

test("old .html addresses redirect once to the clean page", async ({ request }) => {
  for (const [from, to] of [["/about.html", "/about"], ["/products/grease.html", "/products/grease"], ["/index.html", "/"]]) {
    const r = await request.get(from, { maxRedirects: 0 });
    expect(r.status(), from).toBe(301);
    expect(r.headers().location, from).toBe(to);
    expect((await request.get(to, { maxRedirects: 0 })).status(), to).toBe(200);
  }
});

test("no analytics load without an ID", async ({ request }) => {
  expect(await (await request.get("/")).text()).not.toContain("googletagmanager");
});

test("security and cache headers are sent", async ({ request }) => {
  test.skip(!process.env.BASE_URL, "The Firebase emulator does not send firebase.json headers");
  const r = (await request.get("/")).headers();
  expect(r["strict-transport-security"]).toMatch(/max-age=315\d{5}/);
  expect(r["content-security-policy"]).toContain("default-src 'self'");
  expect(r["x-content-type-options"]).toBe("nosniff");
});

test("the base oil page shows confirmed grades and no pending applications", async ({ page }) => {
  await page.goto("/products/base-oil");
  for (const g of ["Light", "Medium", "Heavy"]) await expect(page.getByRole("listitem").getByText(g, { exact: true })).toBeVisible();
  await expect(page.getByRole("region", { name: "Applications and packaging" })).toHaveCount(0);
  await page.goto("/products");
  await expect(page.getByRole("list", { name: "Available grades: Light, Medium, Heavy" })).toBeVisible();
});
