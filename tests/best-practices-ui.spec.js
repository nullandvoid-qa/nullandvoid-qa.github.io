// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Best-practice UX sections", () => {
  test("homepage exposes practical learning sections and clear navigation", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.locator(".learning-method")).toBeVisible();
    await expect(page.locator("#learning-method-title")).toContainText(/Aprenda\. Teste\. Comprove\.|Learn it\. Test it\. Prove it\./i);
    await expect(page.locator('.hero-actions [data-nav="tracks"]')).toBeVisible();
  });
});
