// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Reviewed navigation and responsive flows', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  test('opens a shared route and restores it with browser back and forward', async ({ page }) => {
    await page.goto('/#/tracks');
    await expect(page.locator('#view-tracks')).toHaveClass(/active/);
    await expect(page.locator('#tracks-grid .track-card').first()).toBeVisible();

    await page.evaluate(() => window.navigate('track', { trackId: 'starter' }));
    await expect(page).toHaveURL(/#\/track\/starter$/);
    await expect(page.locator('#view-track')).toHaveClass(/active/);

    await page.goBack();
    await expect(page.locator('#view-tracks')).toHaveClass(/active/);

    await page.goForward();
    await expect(page.locator('#view-track')).toHaveClass(/active/);
  });

  test('preserves a direct in-page anchor instead of treating it as a route', async ({ page }) => {
    await page.goto('/#certificate-showcase');

    await expect(page).toHaveURL(/#certificate-showcase$/);
    await expect(page.locator('#certificate-showcase')).toBeVisible();
  });

  test('renders an English mobile lesson after changing language', async ({ page }) => {
    await page.goto('/');
    const lessonId = await page.evaluate(() => {
      const mobileTrack = window.NVApp?.state?.tracks?.find((track) => track.id === 'mobile');
      return mobileTrack?.courses?.[0]?.lessons?.[0]?.id || null;
    });
    expect(lessonId).toBeTruthy();

    await page.locator('#lang-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.evaluate((id) => window.navigate('lesson', { lessonId: id }), lessonId);

    await expect(page.locator('#view-lesson')).toHaveClass(/active/);
    await expect(page.locator('#lesson-detail .lesson-body')).toContainText('Android Emulator — Basics');
    await expect(page.locator('#lesson-detail .lesson-body')).toContainText('Expected result');
    await expect(page.locator('#lesson-detail .lesson-body')).toContainText('Install Appium and the Android driver');

    const mobileLessonIds = await page.evaluate(() => (
      window.NVApp?.state?.tracks?.find((track) => track.id === 'mobile')
        ?.courses?.flatMap((course) => course.lessons.map((lesson) => lesson.id)) || []
    ));
    expect(mobileLessonIds).toHaveLength(4);
    for (const id of mobileLessonIds) {
      await page.evaluate((mobileLessonId) => window.navigate('lesson', { lessonId: mobileLessonId }), id);
      const lessonBody = page.locator('#lesson-detail .lesson-body');
      await expect(lessonBody).toContainText('Setup guide and session example');
      await expect(lessonBody).not.toContainText(/Instale Appium|Confirme se|No projeto demo|Sessao WebdriverIO/i);
    }
  });

  test('restores course data from the signed-in account and ignores guest cache keys', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('nv_auth_user', JSON.stringify({ id: 'account-user', name: 'Learner' }));
      localStorage.setItem('nv_account-user_progress', JSON.stringify({
        'account-lesson': { completedAt: '2026-01-01T00:00:00.000Z' },
      }));
      localStorage.setItem('nv_account-user_data', JSON.stringify({
        'testers-guild-bookmarks': ['account-lesson'],
      }));
      localStorage.setItem('testers-guild-progress', JSON.stringify({
        'guest-lesson': { completedAt: '2026-01-02T00:00:00.000Z' },
      }));
      localStorage.setItem('testers-guild-bookmarks', JSON.stringify(['guest-lesson']));
    });

    await page.goto('/');
    await page.waitForFunction(() => window.NVApp?.state?.progress?.['account-lesson']);

    const storedState = await page.evaluate(() => ({
      progress: window.NVApp.state.progress,
      bookmarks: window.NVApp.state.bookmarks,
      guestProgress: localStorage.getItem('testers-guild-progress'),
    }));
    expect(storedState.progress['account-lesson']).toBeTruthy();
    expect(storedState.progress['guest-lesson']).toBeUndefined();
    expect(storedState.bookmarks).toEqual(['account-lesson']);
    expect(storedState.guestProgress).toContain('guest-lesson');
  });

  test('keeps the home page within a phone viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const widths = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(widths.content).toBeLessThanOrEqual(widths.viewport);
  });

  test('verifies a short English certificate code without truncating the input', async ({ page }) => {
    await page.goto('/verify.html?lang=en&code=123');

    await expect(page.locator('#verifyCode')).toHaveValue('123');
    await expect(page.locator('#result')).toHaveClass(/invalid/);
    await expect(page.locator('#result')).toContainText('This code does not match any verified certificate.');
  });
});
