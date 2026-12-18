# Null and Void QA Course

![CI Status](https://github.com/nullandvoid-qa/nullandvoid-qa.github.io/workflows/ci/badge.svg)
![License](https://img.shields.io/badge/license-MIT-green)

Free QA course (PT-BR + EN) with practical tracks, quizzes, labs, and shareable certificates.

## Current status (honest)

- **Good for:** a free starter/intermediate QA learning MVP, portfolio/demo, and self-study.
- **Not yet:** "best free QA course online" in depth/coverage. The platform works, but content coverage and polish still need expansion.
- **Current content (in code):** 5 tracks, 16 courses, 40 lessons, plus quizzes/labs/glossary and local certificate generation.

## What works now

- Bilingual UI (PT-BR / EN toggle)
- Track -> lesson -> quiz flow
- Local progress/bookmarks/dashboard
- PDF/PNG certificate generation (client-side)
- Verification page (`verify.html?code=...`) for locally stored certificates
- Static deploy via GitHub Pages

## Tracks currently available

| Track | Level | Focus |
|---|---|---|
| Testes Basicos / Basic Testing | Beginner | QA fundamentals, SDLC, test types, bug reporting, Git basics |
| Testes Avancados / Advanced Testing | Intermediate | Test techniques, automation basics, API testing, SQL, CI |
| Trilha de Testes Mobile / Mobile Testing | Intermediate | Mobile fundamentals, manual mobile testing, Appium intro |
| Maestria em QA / QA Mastery | Senior | Strategy, leadership, metrics, architecture, mentoring |
| Arena de Carga / Performance | Senior | Performance fundamentals and load/stress concepts/tools |

## Run locally

```bash
git clone https://github.com/nullandvoid-qa/nullandvoid-qa.github.io.git
cd nullandvoid-qa.github.io
npm install
npm run validate:all
python -m http.server 8000
# open http://localhost:8000
```

## Validation

```bash
npm run lint
npm run validate:all
npm run test:e2e
```

## Known limitations

- Progress/certificates are stored in browser localStorage (no backend sync).
- Certificate verification works for certificates stored in the same browser/localStorage context; cross-device verification needs a backend.
- Some lessons are much deeper than others (quality is inconsistent across tracks).
- PT-BR copy still needs a full language/encoding polish pass.
- External resource links should be periodically rechecked.

## Contributing

See `CONTRIBUTING.md`.
