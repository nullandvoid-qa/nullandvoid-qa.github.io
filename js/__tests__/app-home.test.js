describe('app-home fallback rendering', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="home-tracks-grid"></div>
      <div id="home-filter-bar"></div>
      <div id="continue-banner"></div>
      <div id="roadmap-content"></div>
    `;

    window.NVApp = {
      state: {
        lang: 'pt',
        tracks: [],
        persona: null,
        homeFilter: 'all',
      },
      helpers: {
        sortTracksForPersona: jest.fn((tracks) => tracks),
      },
    };

    window.NVIcons = {};
    window.escapeHtml = (value) => String(value);

    jest.resetModules();
    require('../app-home.js');
  });

  afterEach(() => {
    delete window.NVApp;
    delete window.NVIcons;
    delete window.escapeHtml;
    delete window.NVViewHelpers;
    delete window.TG_ROADMAPS;
    delete window.NVAppHome;
    delete window.renderHome;
    delete window.renderTracksPage;
    delete window.renderRoadmap;
  });

  test('renderHome does not throw when view helpers are missing', async () => {
    await expect(window.NVAppHome.renderHome()).resolves.not.toThrow();
    expect(document.getElementById('home-tracks-grid').innerHTML).toContain('O conteúdo da home não está disponível no momento.');
  });

  test('renderTracksPage falls back to empty state when no tracks are available', async () => {
    await window.NVAppHome.renderTracksPage();
    expect(document.getElementById('tracks-grid')).toBeNull();
  });

  test('track filters only include levels represented in the catalogue', async () => {
    document.body.innerHTML += '<div id="track-filter-bar"></div><div id="tracks-grid"></div>';
    window.NVApp.state.tracks = [{ id: 'starter' }, { id: 'web' }];
    window.NVApp.helpers.TRACK_AUDIENCE = { starter: 'beginner', web: 'intermediate' };
    window.NVApp.helpers.renderTrackCard = jest.fn();
    window.NVViewHelpers = {
      wireFilterBar: jest.fn(),
      buildDashboardSkeletonGridHtml: jest.fn(() => ''),
    };

    await window.NVAppHome.renderTracksPage();

    expect(window.NVViewHelpers.wireFilterBar.mock.calls[0][1]).toEqual([
      'all',
      'beginner',
      'intermediate',
    ]);
  });

  test('roadmaps omit unavailable tracks and lessons', () => {
    window.TG_ROADMAPS = {
      beginner: {
        pt: {
          steps: [
            { trackId: 'starter', lessonId: 'lesson-1' },
            { trackId: 'removed-track' },
            { trackId: 'starter', lessonId: 'removed-lesson' },
          ],
        },
      },
      retired: { pt: { steps: [{ trackId: 'removed-track' }] } },
    };
    window.NVApp.helpers.findTrack = (trackId) => trackId === 'starter' ? { id: trackId } : null;
    window.NVApp.helpers.findLesson = (lessonId) => lessonId === 'lesson-1' ? { id: lessonId } : null;
    window.NVViewHelpers = { renderRoadmap: jest.fn() };

    window.NVAppHome.renderRoadmap();

    const renderedRoadmaps = window.NVViewHelpers.renderRoadmap.mock.calls[0][1];
    expect(renderedRoadmaps.beginner.pt.steps).toEqual([{ trackId: 'starter', lessonId: 'lesson-1' }]);
    expect(renderedRoadmaps.retired).toBeUndefined();
  });
});
