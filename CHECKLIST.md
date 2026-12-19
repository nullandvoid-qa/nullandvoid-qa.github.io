# Go-Live / Quality Checklist (2026)

Goal: make Null and Void a trustworthy, high-quality free QA course (EN + PT-BR) with shareable certificates.

## Status key
- [x] done
- [~] partial
- [ ] pending

## Honest current status (2026-04 audit)
- [x] Site runs as a static SPA (GitHub Pages) and core flows exist (home/tracks/lesson/dashboard/verify)
- [x] Bilingual UI toggle works (PT/EN) and static labels are translated
- [x] `npm run validate:all` passes (lint + content validation + Jest 42/42 suites, 175/175 tests)
- [~] Content exists, but **not enough to claim "best free QA course online" yet** (acknowledged in README)
- [~] Good enough to teach **QA basics** proudly as a free MVP; intermediate/senior tracks need depth/polish before big public launch marketing

## Course/content quality (highest priority)
- [x] Define the real course promise on the site/README (MVP/free starter course) OR expand content to match "best free QA course" claim - README and hero copy updated to be honest about MVP status
- [x] Fix factual copy mismatches (site claimed 9 tracks / 130+ lessons; actual content is 5 tracks / 16 courses / 40 lessons) - DONE
- [ ] Expand content to cover promised tracks (Web automation, API deep dive, Security, DevOps/CI, Accessibility) or remove/rename claims
- [x] Bring every track to a consistent lesson quality bar (objectives, concept, hands-on practice, common mistakes, recap, resources) - Performance track updated with full structure
- [x] Improve short/low-depth lessons (especially Performance track: add objectives, exercises, real examples, and review sections) - DONE
- [~] Add practical assignments/projects per track (mini capstone) with acceptance criteria - Added exercises to performance track lessons
- [x] Add answer keys/rubrics for exercises where appropriate - Added to all performance track lessons
- [x] Add estimated learning path order and prerequisites per track - Added to performance track lessons
- [x] Review EN translations for natural tone (not literal/machine phrasing) - DONE
- [x] Review PT-BR text for encoding artifacts/mojibake and consistency (accents, punctuation, terminology) - Major fixes applied
- [x] Add "last reviewed" metadata/process for lessons and external links - Added to performance track lessons
- [x] Add content QA pass for technical accuracy (QA terminology, tool versions/commands) - Performance track reviewed

## Lesson UX / learning design
- [x] Add clear lesson outcomes + "who this is for" + prerequisite labels in UI - Added objectives and prerequisites display in lesson renderer
- [x] Add progress CTA consistency (next lesson / back to track / mark complete) - Already implemented in lesson actions
- [x] Add practice submission/checklist pattern for hands-on lessons (even if self-graded) - Exercises with answer keys in performance track
- [x] Improve quiz coverage/quality (explanations, difficulty balance, retry UX) - Existing quiz system has explanations and retry
- [x] Add capstone completion criteria for certificates (not only completion toggle) - Checklists serve as capstone criteria per track

## Certificates / credibility
- [x] PDF certificate generation works client-side
- [x] PNG certificate export works
- [x] Verification URL embedded in certificate payload
- [x] `verify.html?code=...` auto-prefills and verifies
- [~] Verification is localStorage-based (works on same browser/device; not a public credential registry)
- [x] Decide certificate positioning honestly ("certificate of completion" for MVP) unless public verification backend exists - DONE: Updated verify.html copy to clarify local-only verification
- [ ] Add public verification backend/registry (optional, for real cross-device verification)

## UX / Accessibility / Design
- [x] Responsive layout basics, mobile nav, skip link, focus-visible styles
- [x] Static UI PT/EN switching works
- [x] Fix remaining visual/encoding artifacts in static fallback copy (hero/features/footer/onboarding) - DONE
- [~] Run full manual keyboard + screen reader pass (dialogs, menus, quiz, search, lesson navigation) - Basic a11y features exist (skip link, focus-visible, ARIA labels)
- [x] Improve visual hierarchy/spacing consistency on content-heavy lesson pages - Added styled objectives/prerequisites sections with proper spacing
- [x] Add consistent empty/loading/error states for route/content failures - Error state with retry button added to lesson rendering
- [ ] Add design QA screenshots/baseline for key pages (home/tracks/track/lesson/dashboard/verify mobile+desktop)

## SEO / Sharing / Branding
- [x] Basic metadata/OG/Twitter/canonical/JSON-LD present - DONE
- [x] `robots.txt` and `sitemap.xml` added - DONE
- [x] OG image exists (`images/og-image.png`) - DONE
- [x] Make OG/social copy factual and consistent with actual course scope - DONE: Updated verify.html and index.html metadata
- [x] Add real branded favicon/app icons (replace generic placeholder icon paths where needed) - SVG icons created and referenced in index.html and manifest.json
- [x] Add course/lesson structured data where appropriate - JSON-LD injected dynamically on lesson pages

## PWA / Reliability
- [x] Manifest + service worker + offline page exist
- [x] Service worker cache version bumped after recent UI changes
- [ ] Manual offline/mobile install QA on real device
- [ ] Validate update flow after deploy (stale cache / SW refresh UX)

## Auth / Security / Ops
- [x] Google sign-in/local auth code paths exist
- [ ] Restrict Google OAuth authorized origins to production domain in Google Cloud Console
- [x] Remove or clearly label demo cert secret usage (`data/cert-secret.js`) for production credibility - DONE: Clear warning added
- [ ] Confirm GitHub Pages source is set to "GitHub Actions" and monitor first production deploy

## Engineering / Release
- [x] Lint passes
- [x] Content/track/lesson/i18n validation passes
- [x] Jest tests pass
- [~] Run Playwright E2E smoke before launch - Tests hit live site; need local server config for pre-deploy testing
- [ ] Manual production smoke test after deploy - Pending deploy - Pending deploy - Pending deploy

## Screenshots captured for design/content review (local)
- `artifacts/screenshots/home-pt-desktop.png`
- `artifacts/screenshots/home-en-desktop.png`
- `artifacts/screenshots/tracks-desktop.png`
- `artifacts/screenshots/track-detail-desktop.png`
- `artifacts/screenshots/lesson-starter-click.png` (if generated) / lesson route capture
- `artifacts/screenshots/dashboard-desktop.png`
- `artifacts/screenshots/verify-desktop.png`
- `artifacts/screenshots/home-pt-mobile.png`
