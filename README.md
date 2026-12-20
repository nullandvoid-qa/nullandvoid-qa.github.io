# Null and Void QA Course

![CI Status](https://github.com/nullandvoid-qa/nullandvoid-qa.github.io/workflows/ci/badge.svg)
![License](https://img.shields.io/badge/license-MIT-green)

Free QA course (PT-BR + EN) with practical tracks, quizzes, labs, and shareable certificates.

## Current status (honest)

- **Good for:** a free starter/intermediate QA learning MVP, portfolio/demo, and self-study.
- **Not yet:** "best free QA course online" in depth/coverage. The platform works, but content coverage and polish still need expansion.
- **Current content (in code):** 6 tracks, 9 courses, and 20 lessons, plus quizzes/labs/glossary and local certificate generation.

## What works now

- Bilingual UI (PT-BR / EN toggle)
- Track -> lesson -> quiz flow
- Local progress/bookmarks/dashboard
- PDF/PNG certificate generation (client-side)
- Verification page (`verify.html?code=...`) for locally stored certificates
- Static deploy via GitHub Pages

## Tracks currently available

Recommended order: Basic Testing -> Test Design Techniques -> Agile Practices for QA -> Web Automation Basics. Then choose Performance Testing or Mobile Testing as a practical specialization. Follow each lesson's prerequisites; tool setup time varies by operating system and provider.

| Track | Level | Learner outcome and portfolio evidence | Guided effort |
|---|---|---|---|
| Basic Testing | Beginner | Explain QA's role and produce a risk-based checklist with verifiable criteria and evidence (4 lessons). | About 3-4 hours |
| Test Design Techniques | Intermediate | Produce an equivalence/boundary-value table and an exploratory charter with session notes (2 lessons). | About 2 hours |
| Agile Practices for QA | Intermediate | Record QA contributions to Scrum events and a reviewable Three Amigos example (2 lessons). | About 2 hours |
| Web Automation Basics | Intermediate | Compare tools by project needs and run a Playwright test against a synthetic, in-memory interface (1 lesson). | About 1 hour; setup varies |
| Performance Testing | Intermediate | With basic HTTP and web-architecture knowledge, define a workload and thresholds, run low-volume tests against an authorized target, and interpret results with k6/JMeter (7 lessons). | About 6 hours |
| Mobile Testing Track | Intermediate | Run guided Appium sessions and record reproducible outcomes and troubleshooting evidence (4 labs). | About 4 hours including setup; tool installs and provider access can add time |

These are introductory curricula, not claims of full specialist coverage. API, security, CI/CD, and accessibility topics may appear as examples or references, but are not standalone active tracks yet.

### Portfolio self-review rubric

Score each criterion **0** (missing), **1** (partial or unclear), or **2** (complete and supported by evidence). Each track is scored out of 6; use the lesson answer keys and expected results to guide the review.

| Track | Review criteria |
|---|---|
| Basic Testing | User risk and impact are named; conditions and expected results are observable; evidence is recorded. |
| Test Design Techniques | Valid/invalid partitions and boundaries are covered; expected outcomes match the requirement; exploration notes include findings and follow-up. |
| Agile Practices for QA | Contributions fit the event or perspective; criteria are testable; decisions and follow-up actions are recorded. |
| Web Automation Basics | Test is isolated and repeatable; it checks valid and invalid behavior; setup and result are reproducible. |
| Performance Testing | Target and stop conditions are authorized; workload and thresholds are justified; latency, throughput, and errors are interpreted with evidence. |
| Mobile Testing Track | Device, OS, app, and capabilities are recorded; expected session outcome is verified; troubleshooting notes omit credentials and other secrets. |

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
- Lesson depth varies across tracks; the course is a small learning MVP, not a complete specialist curriculum.
- PT-BR copy still needs a full language/encoding polish pass.
- External resource links should be periodically rechecked.

## Contributing

See `CONTRIBUTING.md`.
