/**
 * Regression tests for the December 2026 review:
 * routes must lead somewhere, pages have addresses, certificate codes are 8 characters.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function loadData(files) {
  const sandbox = {};
  sandbox.window = sandbox;
  const context = vm.createContext(sandbox);
  files.forEach((file) => {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', '..', file), 'utf8'), context, { filename: file });
  });
  return sandbox;
}

describe('learning routes', () => {
  test('every route step points at a path the course offers', () => {
    const data = loadData(['data/tracks.js', 'data/performance-track.js', 'data/mobile-labs.js', 'data/glossary.js']);
    const trackIds = new Set(data.TG_QAWAY_TRACKS.map((track) => track.id));
    if (data.TG_PERFORMANCE_TRACK && data.TG_PERFORMANCE_TRACK.courses) trackIds.add('performance');
    if (Array.isArray(data.TG_MOBILE_LABS) && data.TG_MOBILE_LABS.length) trackIds.add('mobile');
    const lessonIds = new Set(
      data.TG_QAWAY_TRACKS.concat([data.TG_PERFORMANCE_TRACK])
        .flatMap((track) => track.courses.flatMap((course) => course.lessons.map((lesson) => lesson.id))),
    );

    const steps = Object.values(data.TG_ROADMAPS)
      .flatMap((route) => Object.values(route))
      .flatMap((localized) => localized.steps);

    expect(steps.length).toBeGreaterThan(0);
    expect(steps.filter((step) => !trackIds.has(step.trackId))).toEqual([]);
    expect(steps.filter((step) => step.lessonId && !lessonIds.has(step.lessonId))).toEqual([]);
  });

  test('both languages list the same paths in the same order', () => {
    const data = loadData(['data/glossary.js']);
    Object.values(data.TG_ROADMAPS).forEach((route) => {
      expect(route.en.steps.map((step) => step.trackId)).toEqual(route.pt.steps.map((step) => step.trackId));
    });
  });
});

describe('page addresses', () => {
  beforeAll(() => {
    window.NVApp = { state: { currentView: 'home', viewParams: {} }, helpers: {} };
    require('../app-navigation.js');
  });

  test('each view has an address and the address leads back to the view', () => {
    const { buildRouteHash, parseRouteHash } = window.NVRouter;
    expect(buildRouteHash('home', {})).toBe('');
    expect(buildRouteHash('tracks', {})).toBe('#/tracks');
    expect(buildRouteHash('lesson', { lessonId: 'perf-l1' })).toBe('#/lesson/perf-l1');
    expect(parseRouteHash('#/lesson/perf-l1')).toEqual({ view: 'lesson', params: { lessonId: 'perf-l1' } });
    expect(parseRouteHash('#/track/starter')).toEqual({ view: 'track', params: { trackId: 'starter' } });
    expect(parseRouteHash('#/quiz/web')).toEqual({ view: 'quiz', params: { trackId: 'web' } });
    expect(parseRouteHash('#/dashboard')).toEqual({ view: 'dashboard', params: {} });
  });

  test('in-page anchors and unknown addresses are not treated as views', () => {
    const { parseRouteHash } = window.NVRouter;
    expect(parseRouteHash('#certificate-showcase')).toBeNull();
    expect(parseRouteHash('#main-content')).toBeNull();
    expect(parseRouteHash('#/nope')).toBeNull();
    expect(parseRouteHash('#/lesson')).toBeNull();
    expect(parseRouteHash('')).toBeNull();
  });
});

describe('certificate codes', () => {
  test('a verification code is always 8 characters', () => {
    require('../certificates.js');
    const names = ['A', 'Ana Silva', 'Kaio Garcia', 'x', 'Zé', 'Test User 123', 'b', 'c', 'd', 'e'];
    names.forEach((name, index) => {
      const code = window.TG_CERTIFICATES.generateVerificationCode(name, 'starter', `2026-12-${10 + index}`);
      expect(code).toMatch(/^[0-9A-F]{8}$/);
    });
  });
});
