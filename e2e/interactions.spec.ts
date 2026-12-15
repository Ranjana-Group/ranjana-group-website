import type { Page } from "@playwright/test";

import { expect, test } from "./fixtures";

const main = (page: Page) => page.locator("main");

async function fillContact(page: Page) {
  const f = main(page).locator("form");
  await f.getByLabel("Full Name *").fill("Test Person");
  await f.getByLabel("Email Address *").fill("test@example.com");
  await f.getByLabel("Mobile Number *").fill("+91 98765 43210");
  return f;
}

test("quote form validates, then sends the quote template", async ({ page, emails }) => {
  await page.goto("/contact");
  const form = main(page).locator("form");
  await form.getByRole("button", { name: "Request a Quote" }).click();
  await expect(form.getByText("Please select a product.")).toBeVisible();
  await expect(form.getByLabel("Full Name *")).toBeFocused();
  expect(emails).toHaveLength(0);

  await fillContact(page);
  await form.getByLabel("Product of Interest *").selectOption({ index: 1 });
  await form.getByLabel("Required Quantity *").fill("12.5");
  await form.getByLabel("Unit of Measurement *").selectOption("MT");
  await form.getByLabel("Delivery Location *").fill("Nagpur");
  await form.getByRole("button", { name: "Request a Quote" }).click();
  await expect(page.getByText("Thank you! Your request has been sent")).toBeVisible();
  expect(emails).toHaveLength(1);
  expect(emails[0]).toMatchObject({ service_id: "service_f4c0bz7", template_id: "template_97dlv44" });
});

test("general enquiry uses the general template", async ({ page, emails }) => {
  await page.goto("/contact?type=general");
  const form = await fillContact(page);
  await form.getByLabel("Product of Interest *").selectOption({ index: 1 });
  await form.getByLabel("Message / Requirements *").fill("Automated test message");
  await form.getByRole("button", { name: "Send Enquiry" }).click();
  await expect(page.getByText("Thank you! Your request has been sent")).toBeVisible();
  expect(emails[0]).toMatchObject({ template_id: "template_je67xjr" });
});

test("a rejected email shows an error and keeps the details", async ({ page, emailStatus }) => {
  emailStatus.value = 400;
  await page.goto("/contact?type=general");
  const form = await fillContact(page);
  await form.getByLabel("Product of Interest *").selectOption({ index: 1 });
  await form.getByLabel("Message / Requirements *").fill("Automated test message");
  await form.getByRole("button", { name: "Send Enquiry" }).click();
  await expect(form.getByRole("alert")).toBeVisible();
  await expect(form.getByLabel("Full Name *")).toHaveValue("Test Person");
});

test("?product= preselects the product", async ({ page }) => {
  await page.goto("/contact?product=grease");
  await expect(main(page).getByLabel("Product of Interest *")).not.toHaveValue("");
});

test("product page quote button opens the dialog with that product", async ({ page }) => {
  await page.goto("/products/grease");
  await main(page).getByRole("button", { name: "Request a Quote" }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel("Product of Interest *")).not.toHaveValue("");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("product search filters, updates the address and clears", async ({ page }) => {
  await page.goto("/products");
  const search = page.getByLabel("Search products");
  await search.fill("grease");
  await expect(page).toHaveURL(/q=grease/);
  await search.fill("zzzz");
  await expect(page.getByText("No products found")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByText("Showing 3 results")).toBeVisible();
  await page.goto("/products?category=grease");
  await expect(page.getByText("Showing 1 result", { exact: true })).toBeVisible();
});

test("desktop menu works with the keyboard", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  const company = nav.getByRole("button", { name: /Company/ });
  await company.focus();
  await page.keyboard.press("Enter");
  await expect(company).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(company).toHaveAttribute("aria-expanded", "false");
  await company.click();
  await page.locator("header").getByRole("menuitem", { name: "About Us" }).or(page.locator("header").getByRole("link", { name: "About Us" })).first().click();
  await expect(page).toHaveURL(/\/about$/);
});

test("mobile menu opens, navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Products", exact: true }).click();
  await expect(page).toHaveURL(/\/products$/);
  await expect(page.getByRole("button", { name: "Close menu" })).toBeHidden();
});

test("award photos open, step with arrow keys and close", async ({ page }) => {
  await page.goto("/");
  const first = page.getByRole("button", { name: /photo 1 of 9, open full size/ });
  await first.click();
  const dialog = page.getByRole("dialog", { name: "Award gallery" });
  await expect(dialog.getByText("1 / 9")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByText("2 / 9")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(first).toBeFocused();
});

test("infrastructure carousel and list stay in step", async ({ page }) => {
  await page.goto("/manufacturing");
  const lab = page.getByRole("button", { name: "Laboratory", exact: true });
  await lab.click();
  await expect(lab).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText(/^Photo 3 of 4/)).toBeAttached();
  await page.getByRole("button", { name: "Next photo" }).click();
  await expect(page.getByRole("button", { name: "Packaging & dispatch" })).toHaveAttribute("aria-pressed", "true");
});

test("careers form validates the CV and reports it is not configured", async ({ page, emails }) => {
  await page.goto("/career");
  await expect(page.getByText(/There are no open positions at the moment/)).toBeVisible();
  await main(page).getByRole("button", { name: "Submit Your Profile" }).first().click();
  const d = page.getByRole("dialog", { name: "Application form" });
  const file = d.locator("input[type=file]");
  await file.setInputFiles({ name: "cv.pdf", mimeType: "application/pdf", buffer: Buffer.from("not a pdf") });
  await d.getByRole("button", { name: "Submit application" }).click();
  await expect(d.getByText(/Only PDF files are accepted/)).toBeVisible();
  await expect(d.getByText("Please give your consent so we can consider your application.")).toBeVisible();
  await file.setInputFiles({ name: "cv.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4 test") });
  await d.getByLabel("Full name *").fill("Test Person");
  await d.getByLabel("Email address *").fill("test@example.com");
  await d.getByLabel("Mobile number *").fill("+91 98765 43210");
  await d.getByRole("checkbox").check();
  await d.getByRole("button", { name: "Submit application" }).click();
  await expect(d.getByText("Online applications are not available yet")).toBeVisible();
  expect(emails).toHaveLength(0);
});

test("contact links point to the right places", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator("a[href^='https://wa.me/919373307882']").first()).toBeVisible();
  await expect(main(page).locator("a[href='tel:+919373307882']")).toBeVisible();
  await expect(main(page).locator("a[href^='mailto:info@ranjanaindustries.com']")).toBeVisible();
});

test("page changes jump to the top without an animated scroll", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Products", exact: true }).click();
  await page.waitForURL("**/products");
  // Smooth scrolling from the page bottom would pass through many positions.
  const positions = await page.evaluate(async () => {
    const seen = new Set<number>();
    for (let i = 0; i < 30; i++) {
      seen.add(Math.round(window.scrollY));
      await new Promise(requestAnimationFrame);
    }
    return [...seen];
  });
  expect(positions.length).toBeLessThanOrEqual(2);
  expect(positions.at(-1)).toBe(0);
});

test("footer shows four social icons", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  for (const name of ["Facebook", "Instagram", "LinkedIn", "YouTube"]) {
    await expect(footer.getByRole("link", { name: new RegExp(name) })).toBeVisible();
  }
});

test("social icons show in the footer and menu on phones", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await expect(page.locator("footer").getByRole("link", { name: /^(Facebook|Instagram|LinkedIn|YouTube)/ })).toHaveCount(4);
  await page.locator("header button[aria-controls='mobile-menu'], header button[aria-label*='menu' i]").first().click();
  const icons = page.locator("#mobile-menu").getByRole("link", { name: /^(Facebook|Instagram|LinkedIn|YouTube)/ });
  await expect(icons).toHaveCount(4);
  await icons.last().scrollIntoViewIfNeeded();
  await expect(icons.last()).toBeInViewport();
});
