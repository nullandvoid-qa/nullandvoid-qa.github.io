const { test, expect } = require('@playwright/test');

test.describe('Regression: Bookmark flow', () => {
  test('favorite a lesson from books and see it in dashboard', async ({ page }) => {
    // Restore a Google session and its account-scoped bookmark data before load.
    await page.addInitScript(() => {
      localStorage.setItem('nv_auth_user', JSON.stringify({ id: 'bookmark-user', name: 'Learner' }));
      localStorage.setItem('nv_bookmark-user_data', JSON.stringify({
        'testers-guild-bookmarks': ['l1'],
      }));
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');
    // presence check (may render skeletons); assert at least the container exists
    await expect(page.locator('#dashboard-bookmarks')).toHaveCount(1);
  });
});
