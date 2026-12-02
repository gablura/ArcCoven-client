import { defineConfig, devices } from "@playwright/test";

/**
 * E2E config (Step 7). The specs in e2e/ cover what can run without a
 * live backend + Clerk instance: public pages and the auth guards.
 * Full-stack flows (register → escalate → approve → audit) are written
 * as fixme placeholders — see e2e/README.md for what they need.
 */
export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["html", { open: "never" }], ["list"]] : "list",
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3000",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        // Placeholder keys so Clerk middleware boots — the specs never
        // authenticate; guards redirect before any real Clerk call.
        env: {
          NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: "pk_test_Y2ktY2kucGxhY2Vob2xkZXIuZXhhbXBsZSQ",
          CLERK_SECRET_KEY: "sk_test_cGxhY2Vob2xkZXItc2VjcmV0LWtleS1mb3ItZW52LW9ubHk",
          NEXT_PUBLIC_API_URL: "http://localhost:4000",
        },
        command: "npm run build && npm run start",
        url: "http://localhost:3000",
        timeout: 240_000,
        reuseExistingServer: !process.env.CI,
      },
});
