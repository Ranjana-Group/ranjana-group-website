import { test as base, expect } from "@playwright/test";

/** Every test blocks EmailJS, so no real email can ever be sent. */
export const test = base.extend<{ emails: Record<string, unknown>[]; emailStatus: { value: number } }>({
  emailStatus: async ({}, provide) => {
    await provide({ value: 200 });
  },
  emails: [
    async ({ context, emailStatus }, provide) => {
      const sent: Record<string, unknown>[] = [];
      await context.route(/api\.emailjs\.com/, async (route) => {
        const req = route.request();
        const headers = { "access-control-allow-origin": "*", "access-control-allow-headers": "*" };
        if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers });
        sent.push(req.postDataJSON());
        return route.fulfill({ status: emailStatus.value, headers, body: "OK" });
      });
      await provide(sent);
    },
    { auto: true },
  ],
});
export { expect };

export const paths = [
  "/", "/about", "/products", "/products/base-oil", "/products/lubricants", "/products/grease",
  "/manufacturing", "/quality", "/sustainability", "/industries", "/news", "/contact",
  "/partner-with-us", "/career", "/privacy-policy", "/terms",
];
export const demoNews = [
  "/news/demo-article-company-update",
  "/news/demo-article-industry-insight",
  "/news/demo-article-quality-update",
];
