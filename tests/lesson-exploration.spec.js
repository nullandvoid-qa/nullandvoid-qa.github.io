// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Lesson exploration coverage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
  });

  test("opens lessons from main tracks and performance track", async ({ page }) => {
    // (guest sign-in removed) continue without local guest auth

    const lessons = await page.evaluate(() => {
      const normalizeTrack = (track, fallbackId) => ({
        id: track?.id || fallbackId,
        title: track?.title || fallbackId,
        courses: Array.isArray(track?.courses) ? track.courses : [],
      });

      const collected = [];
      const addTrack = (track, fallbackId) => {
        const normalized = normalizeTrack(track, fallbackId);
        normalized.courses.forEach((course) => {
          (course?.lessons || []).forEach((lesson) => {
            collected.push({
              trackId: normalized.id,
              trackTitle: normalized.title,
              courseId: course?.id || "",
              courseTitle: course?.title || "",
              lessonId: lesson?.id || "",
              lessonTitle: lesson?.title || "",
            });
          });
        });
      };

      const mainTracks = window.TG_QAWAY_TRACKS || [];
      mainTracks.forEach((track) => addTrack(track, "track"));

      if (window.TG_PERFORMANCE_TRACK?.courses) {
        addTrack(
          {
            id: "performance",
            title: window.TG_PERFORMANCE_TRACK.title || "Performance",
            courses: window.TG_PERFORMANCE_TRACK.courses,
          },
          "performance",
        );
      }

      return collected;
    });

    expect(lessons.length).toBeGreaterThan(0);

    for (const lesson of lessons) {
      await page.evaluate((lessonId) => window.navigate("lesson", { lessonId }), lesson.lessonId);
      await page.waitForSelector("#lesson-detail", { timeout: 15000 });
      await expect(page.locator("#lesson-detail")).toContainText(lesson.lessonTitle);
      await expect(page.locator("#lesson-detail .lesson-body")).not.toBeEmpty();
      await expect(page.locator("#btn-bookmark")).toBeVisible();
      await expect(page.locator("#btn-complete")).toBeVisible();

      await page.locator("#btn-bookmark").waitFor({ state: "visible", timeout: 5000 });
      await page.locator("#btn-bookmark").evaluate(el => el.click());
      await page.waitForTimeout(150);
      await expect(page.locator("#btn-bookmark")).toHaveClass(/bookmarked/);

      await page.locator("#btn-complete").evaluate(el => el.click());
      await page.waitForTimeout(150);
      await expect(page.locator("#btn-complete")).toContainText(/Marcar como n[ãa]o conclu[íi]da|incomplete|unmark|unmarkComplete/i);
    }
  });
});
