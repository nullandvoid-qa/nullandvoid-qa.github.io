/**
 * app-achievements.js
 *
 * Achievement detection, unlocking, and rendering for the dashboard.
 * Reads shared app state from window.NVApp.state.
 */
(function () {
  function getState() {
    return window.NVApp?.state || {};
  }

  function getHelpers() {
    return window.NVApp?.helpers || {};
  }

  function safeLoadJson(key, fallback, validator) {
    if (typeof window !== 'undefined' && window.NVAppStorage?.safeLoadJson) {
      try { return window.NVAppStorage.safeLoadJson(key, fallback, validator); } catch (e) { return fallback; }
    }
    return fallback;
  }

  function safeSaveJson(key, data) {
    if (typeof window !== 'undefined' && window.NVAppStorage?.safeSaveJson) {
      try { return window.NVAppStorage.safeSaveJson(key, data); } catch (e) { return false; }
    }
    return false;
  }

  function getStoredAchievements() {
    const key = 'testers-guild-unlocked-achievements';
    return safeLoadJson(key, [], (data) => Array.isArray(data));
  }

  function saveStoredAchievements(achievements) {
    const key = 'testers-guild-unlocked-achievements';
    safeSaveJson(key, achievements);
  }

  function safeShowToast(message) {
    if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
      window.showToast(message);
    }
  }

  function safeTranslate(key, fallback) {
    if (typeof window !== 'undefined' && typeof window.t === 'function') {
      return window.t(key, fallback);
    }
    return fallback || key;
  }

  function checkAchievements() {
    const state = getState();
    const helpers = getHelpers();
    const global = helpers.getGlobalProgress();
    const quizTrackIds = (state.tracks || [])
      .filter((track) => track && helpers.quizzes && helpers.quizzes[track.id])
      .map((track) => track.id);
    const passedAll = quizTrackIds.length
      ? quizTrackIds.filter((trackId) => (state.quizzesPassed || {})[trackId]).length
      : Object.keys(state.quizzesPassed || {}).length;
    const bookmarkCount = (state.bookmarks || []).length;
    const unlockedIds = [];

    const achievementsList = window.TG_ACHIEVEMENTS || [];

    const trackDone = (trackId) => {
      const track = (state.tracks || []).find((tr) => tr.id === trackId);
      return track ? helpers.getTrackProgress(track).pct === 100 : false;
    };
    // A route is complete when every path it lists is complete.
    const routeDone = (routeKey, fallbackTrackIds) => {
      const steps = window.TG_ROADMAPS?.[routeKey]?.pt?.steps;
      const ids = Array.isArray(steps) && steps.length
        ? [...new Set(steps.map((step) => step.trackId))]
        : fallbackTrackIds;
      return ids.length > 0 && ids.every(trackDone);
    };
    const quizTotal = quizTrackIds.length || 9;

    const rules = [
      { id: 'first_lesson', test: () => global.done >= 1 },
      { id: 'ten_lessons', test: () => global.done >= 10 },
      // "Everything done" on a small catalogue, 50 lessons on a large one.
      { id: 'fifty_lessons', test: () => global.total > 0 && global.done >= Math.min(50, global.total) },
      {
        id: 'track_complete',
        test: () => (state.tracks || []).some((tr) => helpers.getTrackProgress(tr).pct === 100),
      },
      { id: 'quiz_pass', test: () => passedAll >= 1 },
      { id: 'all_quizzes', test: () => passedAll >= quizTotal },
      { id: 'recruit_route', test: () => routeDone('beginner', ['starter']) },
      { id: 'master_route', test: () => routeDone('senior', ['leadership']) },
      { id: 'bookworm', test: () => bookmarkCount >= 5 },
      {
        id: 'checklist_done',
        test: () => {
          return Object.values(state.checklistState || {}).some(
            (arr) => Array.isArray(arr) && arr.length > 0,
          );
        },
      },
    ];

    const prev = getStoredAchievements();
    const unlockedList = [...prev];

    rules.forEach((rule) => {
      if (rule.test() && !unlockedList.includes(rule.id)) {
        unlockedIds.push(rule.id);
        unlockedList.push(rule.id);
      }
    });

    if (unlockedIds.length) {
      saveStoredAchievements(unlockedList);
      unlockedIds.forEach((id) => {
        const ach = achievementsList.find((a) => a.id === id);
        if (ach) {
          safeShowToast(
            `${ach.icon ? ach.icon + ' ' : ''}${safeTranslate('toast.achievementUnlocked', 'Achievement unlocked!')}: ${ach[state.lang]?.title || ach.pt?.title || ''}`,
          );
        }
      });
    }
    return unlockedList;
  }

  function renderAchievements() {
    const state = getState();
    const grid = document.getElementById('achievements-grid');
    if (!grid) return;
    const achievementsList = window.TG_ACHIEVEMENTS || [];
    const unlocked = getStoredAchievements();
    grid.innerHTML = window.NVViewHelpers.buildAchievementsHtml(
      achievementsList,
      unlocked,
      state.lang,
      window.escapeHtml,
      window.NVIcons,
      window.t,
    );
  }

  window.NVAppAchievements = { checkAchievements, renderAchievements };
  window.checkAchievements = checkAchievements;
  window.renderAchievements = renderAchievements;
})();
