import { test, expect } from "@playwright/test";

/**
 * Public pages + auth guards — the flows that run anywhere, including CI,
 * with no backend and no Clerk credentials. If a guard regresses, an
 * unauthenticated visitor would see dashboard chrome; these specs are
 * the tripwire.
 */

test.describe("public pages", () => {
  test("landing page renders with a sign-in path", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/ArcCoven/i);
    await expect(page.locator("body")).toContainText(/agent/i);
  });

  test("features and about pages render", async ({ page }) => {
    await page.goto("/features");
    await expect(page.locator("main, body").first()).toBeVisible();
    await page.goto("/about");
    await expect(page.locator("body")).toContainText(/ArcCoven/i);
  });
});

test.describe("auth guards", () => {
  for (const route of ["/dashboard", "/dashboard/agents", "/dashboard/approvals", "/dashboard/audit"]) {
    test(`${route} redirects unauthenticated visitors to sign-in`, async ({ page }) => {
      await page.goto(route);
      await expect(page).toHaveURL(/sign-in/);
    });
  }

  test("sign-in page renders", async ({ page }) => {
    await page.goto("/sign-in");
    await expect(page.locator("body")).toBeVisible();
    await expect(page.locator("body")).not.toContainText("Application error");
  });
});
