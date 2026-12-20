describe('app-storage integration with NVAuth and storage', () => {
  beforeEach(() => {
    jest.resetModules();
    delete window.NVAppStorage;
    delete window.NVAuth;
    localStorage.clear();
  });

  test('saveProgress syncs through NVAuth only when authenticated', () => {
    const NVAuthMock = {
      isAuthenticated: true,
      user: { id: 'account-1' },
      setProgress: jest.fn(),
    };
    window.NVAuth = NVAuthMock;
    const { saveProgress } = require('../app-storage.js');
    const state = { lessonA: { completedAt: '2024-01-01' } };
    saveProgress(state);
    expect(NVAuthMock.setProgress).toHaveBeenCalledWith(state);
    expect(localStorage.getItem('testers-guild-progress')).toBeNull();
  });

  test('does not load or save guest progress from the legacy local cache', () => {
    localStorage.setItem('testers-guild-progress', JSON.stringify({ old: { completedAt: '2024-01-01' } }));
    const { saveLastLesson } = require('../app-storage.js');
    const { loadProgress, saveProgress: persist } = require('../app-storage.js');

    expect(loadProgress()).toEqual({});
    expect(persist({ guest: { completedAt: '2024-01-01' } })).toBe(false);
    saveLastLesson('l42');
    expect(localStorage.getItem('testers-guild-last-lesson')).toBeNull();
    expect(localStorage.getItem('testers-guild-progress')).toContain('"old"');
  });

  test('account data helpers do not write user progress keys to the shared cache', () => {
    const data = {};
    window.NVAuth = {
      isAuthenticated: true,
      user: { id: 'account-1' },
      getData: jest.fn((key, fallback) => data[key] ?? fallback),
      setData: jest.fn((key, value) => {
        data[key] = value;
        return true;
      }),
    };
    const { safeSaveJson, safeLoadJson } = require('../app-storage.js');
    const bookmarks = ['lesson-1'];

    expect(safeSaveJson('testers-guild-bookmarks', bookmarks)).toBe(true);
    expect(safeLoadJson('testers-guild-bookmarks', [])).toEqual(bookmarks);
    expect(window.NVAppStorage.safeLoadJson('testers-guild-bookmarks', [])).toEqual(bookmarks);
    expect(window.NVAuth.setData).toHaveBeenCalledWith('testers-guild-bookmarks', bookmarks);
    expect(localStorage.getItem('testers-guild-bookmarks')).toBeNull();
  });
});
