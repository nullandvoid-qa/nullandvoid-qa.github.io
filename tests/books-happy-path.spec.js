// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Books library - placeholder", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/books/index.html");
    await page.waitForLoadState("networkidle");
  });

  test("renders the books placeholder page", async ({ page }) => {
    await expect(page.locator("h1")).toContainText(/Biblioteca de Resumos|Book Library/i);
    await expect(page.locator(".books-list")).toBeVisible();
  });
});
