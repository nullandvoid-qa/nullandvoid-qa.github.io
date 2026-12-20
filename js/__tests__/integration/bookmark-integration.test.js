const bookmarkPage = require('../../../page-objects/bookmark.page');

beforeEach(() => {
  bookmarkPage.clear();
  jest.resetModules();
  localStorage.clear();
  const accountData = {};
  window.NVAuth = {
    isAuthenticated: true,
    user: { id: 'bookmark-test-user' },
    getData: (key, fallback) => accountData[key] ?? fallback,
    setData: jest.fn((key, value) => {
      accountData[key] = value;
      return true;
    }),
  };
  require('../../app-storage.js');
});

test('favorite toggles bookmark state and persists to authenticated account data', () => {
  // arrange
  bookmarkPage.init();
  // ensure app-bookmarks is loaded to provide toggleBookmark implementation
  require('../../app-bookmarks.js');

  const lessonId = 'lesson-integration-1';

  // act - favorite
  bookmarkPage.favorite(lessonId);

  // assert
  expect(bookmarkPage.isFavorited(lessonId)).toBe(true);
  expect(window.NVAuth.setData).toHaveBeenCalledWith('testers-guild-bookmarks', [lessonId]);
  expect(localStorage.getItem('testers-guild-bookmarks')).toBeNull();

  // act - unfavorite
  bookmarkPage.favorite(lessonId);
  expect(bookmarkPage.isFavorited(lessonId)).toBe(false);
  expect(window.NVAuth.setData).toHaveBeenLastCalledWith('testers-guild-bookmarks', []);
  expect(localStorage.getItem('testers-guild-bookmarks')).toBeNull();
});
