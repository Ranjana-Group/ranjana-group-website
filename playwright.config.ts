import { defineConfig } from "@playwright/test";

const PORT = 3100;

/** Runs against the production build (`npm run build` first) in installed Chrome. */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  workers: 4,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: "chrome",
    viewport: { width: 1440, height: 900 },
  },
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
  },
});
