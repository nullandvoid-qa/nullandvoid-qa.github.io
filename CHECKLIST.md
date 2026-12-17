# Null and Void QA Course — Go-Live Checklist
> Created: December 2026 | Goal: best free QA course online in EN + PT-BR, with LinkedIn-ready certificates

---

## Legend
- ✅ Done / confirmed working
- 🔴 Broken / blocking
- 🟡 Needs work (not blocking but noticeable)
- 🔵 Nice to have / polish

---

## 1. Infrastructure & CI/CD ✅

| Item | Status | Notes |
|------|--------|-------|
| GitHub Pages deploy workflow | ✅ | `.github/workflows/deploy-pages.yml` — pushes to main trigger full deploy |
| `npm run validate:all` passes | ✅ | lint + track/lesson validation + Jest 171 tests all green |
| ESLint: 0 errors | ✅ | |
| Stylelint: 0 errors | ✅ | |
| HTMLhint: 0 errors | ✅ | |
| Jest: 171/171 passing | ✅ | |
| Translation sync (PT ↔ EN) | ✅ | 130/130 keys matched |
| Service worker cache bump | ✅ | v1.0.12 |

---

## 2. Core App & Navigation 🟡

| Item | Status | Notes |
|------|--------|-------|
| Homepage loads without blank flash | ✅ | Fixed in recent commits |
| Track → Lesson navigation works | ✅ | Breadcrumb renders correctly |
| Language toggle (PT ↔ EN) | ✅ | Persists to localStorage |
| Dark/light theme toggle | ✅ | |
| Global search | ✅ | Finds lessons and tracks |
| Dashboard (progress overview) | ✅ | Stored in localStorage |
| Responsive layout (320px–1920px) | 🟡 | Needs manual verification on live URL |
| Keyboard navigation (tabs, focus rings) | 🟡 | Partial — track cards improved, cert modal untested |
| ARIA labels & landmark roles | 🟡 | Some views missing role="region" labels |
| Skip-to-content link | ✅ | Present in `<header>` |
| Offline fallback (service worker) | 🟡 | Service worker registered; offline UX not fully tested |

---

## 3. Content — Tracks & Lessons 🟡

| Item | Status | Notes |
|------|--------|-------|
| 9 tracks defined in `data/tracks.js` | ✅ | |
| Starter track lessons (l1–l35) | ✅ | Detailed HTML content present |
| Lesson content in both PT-BR and EN | ✅ | In-track content is bilingual |
| Lesson resources / external links | ✅ | Provided per lesson |
| Practical exercises per lesson | 🟡 | Present in sampled lessons; not audited across all 35+ |
| Exercises with answer keys (gabarito) | 🟡 | Partial — some have `<details><summary>Gabarito` blocks |
| Performance track (JMeter/K6) | ✅ | `data/performance-track.js` |
| Mobile track | ✅ | `data/mobile-labs.js` |
| Glossary (50+ terms) | 🟡 | `data/glossary.js` exists; EN translation quality untested |
| Labs section | 🟡 | `data/labs.js` exists; needs live check |
| All 35+ lesson files in `content/lessons/` | ✅ | l1–l35 + perf-l1–l7 |
| Dead links in lesson resources | 🔴 | `scripts/verify-links.js` exists but not run in CI — needs audit |

---

## 4. Certificates 🟡

| Item | Status | Notes |
|------|--------|-------|
| PDF certificate generation (jsPDF) | ✅ | Canvas → PDF pipeline working |
| PNG/social-ready certificate export | ✅ | `generateShareableCertificate()` implemented |
| Certificate always in English | ✅ | PT strings stripped via `isLikelyPortuguese()` guard |
| Verification page (`verify.html`) | 🟡 | Works when authenticated; unauthenticated shows login prompt — OK |
| Verification code is deterministic | ✅ | Hash of name+track+date |
| LinkedIn share workflow | 🟡 | PNG downloads but no one-click "Add to LinkedIn" button |
| Certificate template visual quality | 🟡 | Canvas-drawn; `certificate/template.html` is better looking — not wired up |
| Verification URL in certificate body | ✅ | Points to `verify.html?code=XXXXXXXX` |
| Certificate `cert-secret.js` present | ✅ | Provides signing secret |

---

## 5. i18n / Bilingual Quality 🟡

| Item | Status | Notes |
|------|--------|-------|
| UI strings (i18n.js) PT + EN | ✅ | 180+ keys each |
| Track/course/lesson metadata (translations-*.json) | ✅ | 130 keys, fully synced |
| `translations-en.json` file created | ✅ | Sync script confirms 100% coverage |
| `verify.html` i18n | ✅ | Runtime injection via `applyVerifyI18n()` |
| Hero / homepage EN copy quality | 🟡 | Needs native review — some PT phrasing in EN |
| OG tags — PT-BR page has `og:locale="pt_BR"` | ✅ | |
| OG tags — EN version missing separate meta | 🟡 | No separate EN landing page; lang toggle is JS-only |

---

## 6. Authentication (Google OAuth) 🟡

| Item | Status | Notes |
|------|--------|-------|
| Google Sign-In loads on production | 🟡 | Google Client ID hardcoded — needs domain verification |
| Local dev skips Google Sign-In | ✅ | `isLocalAuthEnvironment()` guard |
| Auth state persisted to localStorage | ✅ | |
| Certificates gated behind auth | 🟡 | Download requires auth — OK for LinkedIn flow, but verify page blocks unauthenticated users |
| Guest/anonymous progress | ✅ | Shared anonymous key when not signed in |
| Client ID in source code | 🔴 | `GOOGLE_CLIENT_ID` hardcoded in `js/auth.js` — should use env / meta tag |

---

## 7. SEO & Discoverability ✅

| Item | Status | Notes |
|------|--------|-------|
| `<meta description>` on index.html | ✅ | |
| OpenGraph tags | ✅ | title, description, image, type |
| Twitter Card meta | ✅ | summary_large_image |
| Schema.org EducationalOrganization JSON-LD | ✅ | |
| `manifest.json` (PWA) | ✅ | |
| `robots` meta: index,follow | ✅ | |
| Canonical URL | ✅ | |
| `og:image` points to `images/og-image.svg` | 🟡 | Verify the SVG actually exists and renders |

---

## 8. Performance & PWA 🟡

| Item | Status | Notes |
|------|--------|-------|
| Font preload (`<link rel="preload">`) | ✅ | Inter + JetBrains Mono preloaded |
| Non-blocking font load (`onload` swap) | ✅ | |
| jsPDF loaded `defer` | ✅ | |
| QR code lib loaded `defer` | ✅ | |
| PWA install banner | ✅ | Mobile-only, bottom position |
| Service worker offline caching | 🟡 | Registered; cache list not audited |
| Lighthouse score (target: 95+ A11y, 90+ Perf) | 🔴 | Not measured recently — needs Lighthouse CI |

---

## 9. Priority Issues to Fix Before Go-Live

### 9.1 — Dead link audit
- Run `npm run validate:links` and fix any broken external links in lesson resources
- Some URLs may be outdated (Testcraft, YouTube videos, etc.)
- ⚠️ `validate:links` now runs in CI (non-blocking) — review output after each deploy

### 9.2 — `og:image` ✅ FIXED
- ~~Confirm `images/og-image.svg` exists and is a valid social card image~~
- ~~LinkedIn and Twitter will reject SVG for card previews — needs a PNG fallback~~
- **Done:** `images/og-image.png` created, all meta tags updated to PNG with proper `og:image:type/width/height`

### 9.3 — Google Client ID ✅ DOCUMENTED
- Comment clarified: OAuth client IDs are public by design
- **Action required:** Lock the authorized JavaScript origins to `https://nullandvoid-qa.github.io` in Google Cloud Console → APIs & Services → Credentials

### 9.4 — LinkedIn "Add to Profile" button ✅ IMPLEMENTED
- ~~After downloading the PNG certificate, add a direct "Add to LinkedIn" CTA button~~
- **Done:** Button added to both certificate modal and dashboard preview section
- Builds correct LinkedIn URL with course name, org name, issue year/month, verify URL, and cert ID

### 9.5 — Certificate template disconnect
- `certificate/template.html` is a gorgeous HTML template but is NOT used for actual generation
- Actual certs use `renderProfessionalCertificate()` (canvas-drawn, text-only)
- Wiring up the HTML template via `certificate/render.js` would produce much better-looking certs
- **Medium effort — recommended for post-launch v2**

### 9.6 — Lesson link audit (external resources)
- Many lesson resources link to 3rd-party URLs (YouTube, ISTQB, Atlassian, etc.)
- `validate:links` now runs in CI (non-blocking) — review dead links after deploy

### 9.7 — Keyboard / ARIA completeness audit
- Quiz view, certificate modal (`role="dialog"` now set), and labs section need ARIA review
- Focus trapping inside modals not confirmed

### 9.8 — EN copy quality review ✅ IMPROVED
- Hero headline updated: "Learn QA from zero to senior — free, practical, and clear."
- EN meta description improved for SEO with track/lesson counts and feature highlights
- **Full native speaker review still recommended before major launch push**

---

## 10. Nice to Have (Post-Launch) 🔵

| Item | Notes |
|------|-------|
| Lighthouse CI in GitHub Actions | Add after go-live; automate score tracking |
| **LinkedIn CTA** ✅ Done | Implemented in certificate modal + dashboard |
| Render HTML certificate template | `certificate/template.html` → wire to `certificate/render.js` for better visual quality |
| Email certificate delivery | Requires backend or EmailJS — out of scope for static site |
| Video lesson embeds (5–10 min) | Roadmap Q1 — YouTube embeds + transcript |
| Interactive in-browser exercises | Roadmap Q2 |
| Community leaderboard (public certs) | Currently only shows own certs on verify.html |
| A/B test hero CTA copy | GA4 or Plausible integration |
| `translations-en.json` EN copy native review | Professional QA terminology check |
| Sitemap.xml | Auto-generate for GitHub Pages SEO |

---

## Quick wins (< 1 hour each)

1. ~~**Add `images/og-image.png`**~~ ✅ Done
2. ~~**Add "Add to LinkedIn" button**~~ ✅ Done
3. ~~**Add `validate:links` to CI**~~ ✅ Done
4. **Fix `og:locale` on EN toggle** — add a `<meta>` swap when language changes
5. **Add `role="main"` missing on a few views** — ARIA landmark completeness
6. **Wire `certificate/template.html`** — replace canvas renderer with HTML→PNG/PDF for better visual quality

---

*Last updated: December 2026*
