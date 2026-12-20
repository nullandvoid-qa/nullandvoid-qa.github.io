describe('app-achievements storage and rendering', () => {
  let accountData;

  beforeEach(() => {
    accountData = {};
    document.body.innerHTML = '<div id="achievements-grid"></div>';
    window.NVApp = {
      state: {
        lang: 'pt',
        quizzesPassed: { track1: { passedAt: '2026-01-01T00:00:00Z', score: 1 } },
        bookmarks: ['l1', 'l2', 'l3', 'l4', 'l5'],
        checklistState: { track1: [1, 2] },
        tracks: [{ id: 'starter' }, { id: 'web' }],
      },
      helpers: {
        getGlobalProgress: jest.fn(() => ({ done: 1, total: 10, pct: 10 })),
        getTrackProgress: jest.fn(() => ({ pct: 100 })),
      },
    };
    window.TG_ACHIEVEMENTS = [
      { id: 'first_lesson', icon: '🔥', pt: { title: 'Primeira lição' } },
      { id: 'bookworm', icon: '📚', pt: { title: 'Bookworm' } },
    ];
    window.NVViewHelpers = { buildAchievementsHtml: jest.fn((achievements, unlocked) => `html:${unlocked.join(',')}`) };
    window.showToast = jest.fn();
    window.t = (key, fallback) => fallback;
    window.NVAppStorage = {
      safeLoadJson: jest.fn((key, fallback) => accountData[key] ?? fallback),
      safeSaveJson: jest.fn((key, data) => {
        accountData[key] = data;
        return true;
      }),
    };

    localStorage.clear();
    jest.resetModules();
    require('../app-achievements.js');
  });

  afterEach(() => {
    delete window.NVApp;
    delete window.TG_ACHIEVEMENTS;
    delete window.NVViewHelpers;
    delete window.showToast;
    delete window.t;
    delete window.NVAppStorage;
    delete window.TG_ROADMAPS;
    delete window.NVAppAchievements;
    delete window.checkAchievements;
    delete window.renderAchievements;
  });

  test('checkAchievements saves unlocked achievement IDs to authenticated account storage', () => {
    const unlocked = window.checkAchievements();

    expect(window.NVAppStorage.safeSaveJson).toHaveBeenCalledWith('testers-guild-unlocked-achievements', unlocked);
    expect(unlocked).toContain('first_lesson');
    expect(unlocked).toContain('bookworm');
    expect(window.showToast).toHaveBeenCalled();
  });

  test('checkAchievements falls back to NVAppStorage when helper storage is available', () => {
    window.NVAppStorage = {
      safeLoadJson: jest.fn((key, fallback) => fallback),
      safeSaveJson: jest.fn(),
    };

    const unlocked = window.checkAchievements();

    expect(window.NVAppStorage.safeSaveJson).toHaveBeenCalledWith('testers-guild-unlocked-achievements', unlocked);
    expect(localStorage.getItem('testers-guild-unlocked-achievements')).toBeNull();
    expect(unlocked).toContain('first_lesson');
    expect(unlocked).toContain('bookworm');
  });

  test('counts only current path quizzes when unlocking all quizzes', () => {
    window.NVApp.helpers.quizzes = { starter: {}, web: {} };
    window.NVApp.state.quizzesPassed = {
      starter: { passedAt: '2026-01-01T00:00:00Z' },
      archived: { passedAt: '2026-01-01T00:00:00Z' },
    };
    window.NVApp.helpers.getGlobalProgress.mockReturnValue({ done: 0, total: 10, pct: 0 });
    window.NVApp.helpers.getTrackProgress.mockReturnValue({ pct: 0 });

    expect(window.checkAchievements()).not.toContain('all_quizzes');

    window.NVApp.state.quizzesPassed.web = { passedAt: '2026-01-02T00:00:00Z' };
    expect(window.checkAchievements()).toContain('all_quizzes');
  });

  test('uses the available route steps and catalogue size for achievements', () => {
    window.TG_ROADMAPS = {
      beginner: { pt: { steps: [{ trackId: 'starter' }, { trackId: 'web' }] } },
    };
    window.NVApp.helpers.getGlobalProgress.mockReturnValue({ done: 10, total: 10, pct: 100 });
    window.NVApp.helpers.getTrackProgress.mockImplementation((track) => ({
      pct: track.id === 'starter' ? 100 : 0,
    }));

    const partial = window.checkAchievements();
    expect(partial).toContain('fifty_lessons');
    expect(partial).not.toContain('recruit_route');

    window.NVApp.helpers.getTrackProgress.mockReturnValue({ pct: 100 });
    expect(window.checkAchievements()).toContain('recruit_route');
  });

  test('renderAchievements reads unlocked achievements from storage and renders fallback HTML', () => {
    accountData['testers-guild-unlocked-achievements'] = ['first_lesson'];

    window.NVAppAchievements.renderAchievements();

    expect(window.NVViewHelpers.buildAchievementsHtml).toHaveBeenCalledWith(
      window.TG_ACHIEVEMENTS,
      ['first_lesson'],
      'pt',
      window.escapeHtml,
      window.NVIcons,
      window.t,
    );
    expect(document.getElementById('achievements-grid').innerHTML).toBe('html:first_lesson');
  });
});
