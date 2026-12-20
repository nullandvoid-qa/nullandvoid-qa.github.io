# Go-Live / Quality Checklist (2026)

Goal: make Null and Void a trustworthy, high-quality free QA course (EN + PT-BR) with shareable certificates.

## Current course quality

- 20 active lessons: 9 foundation/agile/web, 7 performance, and 4 mobile.
- All 20 currently have a 9/10 editorial-readiness score using the course rubric. Scores are not learner-tested; validate them with learners and revise any lesson that falls below 9.
- Performance resources and mobile vendor/sample-app references have been reviewed. Automated checks now cover all 20 active lessons, English content, resource URL format, and PT-BR/EN translation keys.

## Remaining course-quality work

- [ ] Run learner feedback/usability sessions across the active tracks; record scores and revise lessons that do not reach 9/10.
- [ ] Complete the remaining manual technical/source audit for commands and vendor-specific behavior across all active lessons.
- [x] Audit unlinked legacy lesson files (`content/lessons/l9.md`–`l35.md` and duplicate performance markdown). They are retained as archived references and are explicitly documented as not part of the active course.

## Before public launch

### Deployment and PWA
- [ ] Set GitHub Pages source to "GitHub Actions" and monitor the first production deploy. The repository token currently lacks Pages administration permission, so this requires a repository administrator.
- [ ] Run a manual production smoke test after deploy.
- [ ] Validate the service worker update flow after deploy: stale cache, refresh prompt, and activated state.
- [ ] Complete manual PWA install and offline QA on a real mobile device.

### Auth and credentials
- [ ] Restrict Google OAuth authorized origins to the production domain in Google Cloud Console.

### Accessibility
- [ ] Complete a manual keyboard and screen reader pass across dialogs, menus, quizzes, search, certificates, and lesson navigation.
- [x] Resolve the automated accessibility inconsistencies across the home, lessons, certificates, menu, and PWA banner. The remaining manual screen-reader pass is tracked separately.

### Engineering quality
- [x] Run the Playwright E2E smoke suite before launch.
- [x] Expand E2E coverage for navigation, search, certificates, offline fallback, and all 20 active lesson routes.
- [x] Fix remaining lint warnings and active console warning/error output in the test suite.

## Other course and certificate work

- [ ] Add a public verification backend/registry if cross-device, externally verifiable certificates are required.

## Maintenance

- [x] Reduce bootstrap coupling and standardize global application state. The main app now uses the central `NVAppBootstrap.registerAppBindings` registry, with a legacy test fallback only.
- [x] Improve loading, empty, error, retry, and offline states across dynamic lesson and content routes. Automated tests now cover lesson skeleton/empty/error/offline/retry behavior.
