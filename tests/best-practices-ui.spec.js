// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Best-practice UX sections", () => {
  test("homepage exposes guided sections and clear navigation", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.locator("#home-guidance")).toBeVisible();
    await expect(page.locator("#home-guidance h2")).toContainText(/como come[çc]ar|guia r[áa]pido/i);
  });
});
