# Release Notes

## 2026-12-20 — Full review and bug-fix pass

### Fixed

- **English lessons showed Portuguese text.** The lesson page now uses the lesson in the visitor's language (title and body).
- **Learning routes led to dead ends.** Six of the eight "Start" buttons pointed at paths that no longer exist (API, Security, DevOps, Leadership) or at a removed lesson. The routes now list the six paths the course offers, and a step whose path is missing is hidden.
- **Certificate verification page was broken.** Any submitted code raised `t is not defined`. Codes shorter than 8 characters (about 1 in 8) could never be verified; codes are now always 8 characters and older ones still verify.
- **Long code samples stretched the page sideways** (up to 2,900 px wide on a phone). Code now scrolls inside its own box.
- **Achievements never appeared on the Progress page**, and three could not be earned (50 lessons, all 9 quizzes, Master Route). They now follow the real catalogue.
- **"Quizzes passed" counted out of 9**; only four paths have a quiz. The total follows the course.
- **The light/dark choice was forgotten on reload**, and the page flashed the wrong theme while loading.
- **Level labels:** lessons always said "Intermediate"; the Performance card said "Tier senior" (a mistyped translation key, `tierSênior`). Unstarted paths said "In progress".
- **Path cards** showed the lesson count as "modules" and as the hours. They now show lessons and the path's own time estimate.
- **Labs page** was squeezed into a single narrow column.
- **Progress page certificate preview** mixed English and Portuguese and used a US date in Portuguese.
- **Quiz header** printed the icon's internal name (`perf`, `mobile`) for paths without an emoji; the breadcrumb kept the previous path's name when a path has no quiz.
- **Home page waited up to 2 seconds** before showing the paths on a first visit.
- **Offline support:** the install step cached only part of the site and gave up entirely if one file was missing; notification icons used an invalid address.
- **Lesson load error** printed the retry button as raw HTML.
- Toast was unreadable in the light theme; the footer text was centred in the first column only; the phone home page scrolled sideways by a few pixels; `Glossario` → `Glossário`; `Sênior Mode` in English.
- Social sharing image (`images/og-image.png`) was a 70-byte placeholder. Recreated at 1200×630 in the current brand.

### Added

- **Page addresses and the back button.** Every page has its own address (`#/tracks`, `#/lesson/l1`, …), so back/forward work and a lesson can be bookmarked or shared. Opening the site without an address shows the home page with the "continue where you left off" banner.
- Code examples (sandbox) page is styled, translated and linked from the footer.
- `js/__tests__/review-fixes.test.js` covers the routes, the page addresses and the certificate code length.

### Changed

- Guest course progress is now session-only. Persona, bookmarks, quizzes, checklists, achievements, certificates and resume position are persisted only in data scoped to a signed-in Google user; export/import controls were removed.
- This account-scoped data still lives in the current browser. Cross-device Google sync requires a cloud backend and is not provided by the existing sign-in flow.

### Left as is, on purpose

- `data/lesson-enrichment.js` and `data/lesson-quizzes.js` are keyed by the old lesson ids (`s1-l1`, …), so their tips and mini-quizzes are not shown. They were written for the previous curriculum and several no longer match the lesson they would attach to, so they were not reconnected.
- Scratch files in the project root (`tmp_*`, `tmp-roadmap.txt`, `diff.txt`, `original_tracks.js`, `original_tracks2.js`, `staged_tracks.js`, `*.bak`) are not used by the site and can be deleted.

### Validation performed

- npm test (46 suites, 199 tests; 50.14% statements, 38.72% branches, 47.98% functions, 52.74% lines)
- npm run lint
- npm run validate:tracks, validate:lessons, validate:i18n, validate:links
- Local Playwright suite (31 tests passed)
- Full Playwright suite: 32 passed, 2 live-site checks failed because the currently deployed site does not match the local app behavior

The requested 100% whole-project coverage has not been reached; the coverage figures above are the measured result.

## 2026-08-03

### Highlights

- Added a social-ready PNG certificate export in addition to the existing PDF certificate flow.
- Added image-download actions in the certificate dashboard and modal experience.
- Strengthened lesson quality with practical exercises and review metadata for the sampled lessons.
- Added automated validation for tracks, lessons, translations, and internal links.

### Validation performed

- npm test
- npm run lint
- npm run validate:tracks
- npm run validate:lessons
- npm run validate:i18n
- npm run validate:links
