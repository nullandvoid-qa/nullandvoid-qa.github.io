// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Null and Void QA happy path', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should show auth fallback and navigate to a track, complete lesson, and verify progress', async ({ page }) => {
    // (guest sign-in removed) continue without local guest auth

    // Home page should render track cards and allow navigation
    // Wait for any track-card to appear; if not present, navigate to the tracks view.
    const hasTracks = await page.waitForFunction(() => document.querySelectorAll('.track-card').length > 0, { timeout: 5000 }).catch(() => null);
    if (!hasTracks) {
      await page.evaluate(() => window.navigate('tracks'));
      await page.waitForSelector('#view-tracks.active');
    }
    const firstTrackCard = page.locator('.track-card').first();
    await expect(firstTrackCard).toBeVisible();
    await firstTrackCard.click();

    // Track detail should show breadcrumb and lesson list
    await expect(page.locator('#track-breadcrumb')).toBeVisible();
    const firstLesson = page.locator('.lesson-item').first();
    await expect(firstLesson).toBeVisible();
    await firstLesson.click();

    // Lesson page should show complete button and bookmark button
    const completeButton = page.locator('#btn-complete');
    const bookmarkButton = page.locator('#btn-bookmark');
    await expect(completeButton).toBeVisible();
    await expect(bookmarkButton).toBeVisible();

    // Mark lesson as complete and confirm the lesson state updates
    await completeButton.click();
    await expect(completeButton).toHaveText(/Marcar como não concluída|Mark as incomplete/);
    await expect(page.locator('#toast')).toHaveClass(/show/);
    await expect(page.locator('#toast')).toContainText(/Aula concluída|Lesson completed|Conquista desbloqueada!|Achievement unlocked!/);

    // Navigate to dashboard and verify progress stats updated
    await page.locator('header .nav-links a[data-nav="dashboard"]').click();
    await expect(page.locator('#dashboard-stats')).toBeVisible();
    await expect(page.locator('#dashboard-stats')).toContainText(/1\/|1\//);
  });

  test('should complete starter quiz and preserve bookmark in dashboard', async ({ page }) => {
    // (guest sign-in removed) continue without local guest auth

    await page.evaluate(() => window.navigate('track', { trackId: 'starter' }));
    await expect(page.locator('#view-track')).toHaveClass(/active/);

    await expect(page.locator('#track-breadcrumb')).toBeVisible();
    const quizButton = page.locator('#btn-take-quiz');
    await expect(quizButton).toBeVisible();
    await quizButton.click();

    await expect(page.locator('#view-quiz')).toHaveClass(/active/);
    await expect(page.locator('.quiz-card')).toBeVisible();
    await expect(page.locator('.quiz-card h2')).toContainText(/Quiz.*(?:Testes Básicos|Basic Testing)/);

    const questions = page.locator('#quiz-content .quiz-question');
    await expect(questions).toHaveCount(3);
    await questions.nth(0).locator('.quiz-option').nth(1).click();
    await questions.nth(1).locator('.quiz-option').nth(2).click();
    await questions.nth(2).locator('.quiz-option').nth(1).click();
    await page.locator('#quiz-form button[type="submit"]').click();

    // Verify quiz submission worked by checking result content
    const resultEl = page.locator('#quiz-result');
    await expect(resultEl).toHaveClass(/quiz-passed/);
    await expect(resultEl).toContainText('Aprovado!');
    await expect(page.locator('#quiz-result')).toContainText(/Aprovado!|Passed!/);

    await page.locator('header .nav-links a[data-nav="dashboard"]').click();
    // Wait for dashboard bookmarks section to render
    await page.waitForSelector('#dashboard-bookmarks:not(.hidden)', { timeout: 5000 });
    await expect(page.locator('#dashboard-bookmarks')).toBeVisible();
    await expect(page.locator('#dashboard-bookmarks')).toContainText(/Nenhuma aula favoritada ainda.|No bookmarked lessons yet./);

    await page.evaluate(() => window.navigate('tracks'));
    await page.waitForTimeout(1000);
    // Use data-track-id to find starter track
    await page.locator('.track-card[data-track-id="starter"]').first().evaluate(el => el.click());
    await page.locator('.lesson-item').first().click();
    await expect(page.locator('#btn-bookmark')).toBeVisible();
    await page.locator('#btn-bookmark').click();
    await page.evaluate(() => window.navigate('dashboard'));
    await page.waitForTimeout(1000);
    await expect(page.locator('#dashboard-bookmarks')).toContainText(/Iniciação da Guilda|Basic Testing/);
  });

  test('should expose the main homepage CTAs and community quick card', async ({ page, context }) => {
    const heroTitle = await page.locator('.hero-title').innerText();
    expect(heroTitle.replace(/\s+/g, ' ')).toMatch(/Aprenda QA na prática|Learn QA by doing the work/i);
    await expect(page.locator('.learning-method')).toBeVisible();
    await expect(page.locator('.hero-actions [data-nav="tracks"]')).toBeVisible();

    // Click community card action link (Discord) - link has href to discord.gg and opens in new tab
    const communityLink = page.locator('footer a[href*="discord.gg"]').first();
    await expect(communityLink).toBeVisible();

    // Handle new tab navigation
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      communityLink.click()
    ]);
    await newPage.waitForLoadState('domcontentloaded');
    await expect(newPage).toHaveURL(/discord/i);
  });
});