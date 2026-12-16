import { defineConfig } from "@playwright/test";

const PORT = 3100;

/**
 * Runs in installed Chrome against the built site (`npm run build` first) on
 * the Firebase emulator, or against a deployed copy when BASE_URL is set.
 */
const deployed = process.env.BASE_URL;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  workers: 4,
  reporter: "list",
  use: {
    baseURL: deployed ?? `http://localhost:${PORT}`,
    channel: "chrome",
    viewport: { width: 1440, height: 900 },
  },
  webServer: deployed ? undefined : {
    command: "npm run start",
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
  },
});
