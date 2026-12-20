describe('Google account-scoped data persistence', () => {
  beforeEach(() => {
    jest.resetModules();
    localStorage.clear();
    delete window.NVAuth;
    require('../auth.js');
  });

  test('does not read or write anonymous progress or account data', () => {
    const auth = window.NVAuth;

    expect(auth.getStorageKey()).toBeNull();
    expect(auth.getProgress()).toEqual({});
    expect(auth.setProgress({ lesson1: { completedAt: '2026-01-01' } })).toBe(false);
    expect(auth.getData('bookmarks', [])).toEqual([]);
    expect(auth.setData('bookmarks', ['lesson1'])).toBe(false);
    expect(localStorage.length).toBe(0);
  });

  test('isolates course data by authenticated Google user', () => {
    const auth = window.NVAuth;
    auth.user = { id: 'google-user-1' };
    auth.isAuthenticated = true;

    expect(auth.setData('bookmarks', ['lesson1'])).toBe(true);
    expect(auth.getData('bookmarks', [])).toEqual(['lesson1']);

    auth.user = { id: 'google-user-2' };
    expect(auth.getData('bookmarks', [])).toEqual([]);
    expect(auth.setData('bookmarks', ['lesson2'])).toBe(true);

    auth.user = { id: 'google-user-1' };
    expect(auth.getData('bookmarks', [])).toEqual(['lesson1']);
    expect(localStorage.getItem('nv_google-user-1_data')).toContain('lesson1');
    expect(localStorage.getItem('testers-guild-bookmarks')).toBeNull();
  });

  test('restores a persisted Google session by dispatching the login event', () => {
    const user = { id: 'google-user-1', name: 'Learner' };
    const listener = jest.fn();
    document.addEventListener('nvauth:login', listener);
    localStorage.setItem('nv_auth_user', JSON.stringify(user));

    window.NVAuth.init();

    expect(window.NVAuth.isAuthenticated).toBe(true);
    expect(window.NVAuth.user).toEqual(user);
    expect(listener).toHaveBeenCalledWith(expect.objectContaining({
      detail: user,
    }));
    document.removeEventListener('nvauth:login', listener);
  });
});
