# QA Report — quiz-maker (batch-38, Step 5 TESTER / RE_VERIFY, 2027-01-01)

- Tester: `Antigravity (Gemini)` · Page: `src/quiz-maker.html` · Profile: `P0` · Gate: `batch-38-gate.txt` (423 passed, `GATE EXIT 0`)
- Stamp verify: `python -I scripts/build_and_stamp.py --verify` OK; `sha256_dist` = `e61b1693d1394a17d228b27eb7221662659ba412ad971a93815f07b8aec3337f`.

## Re-verification of Step 2 & Step 3 Findings
- L3-1 (Med, Fixed): confirmed `@page{margin:12mm}` and 10pt Courier on `#printArea pre`.
- L3-2 (Med, Fixed): confirmed 1-version 32-question quiz produces 3 continuation pages with no `Version A` in student print text.
- L3-3 (Med, Fixed): confirmed multi-page student PDF builds cleanly (4 pages) with continuation heading logic and no HelperCove branding.
- L3-4 (Low, Accepted): agreed — 59-char SEO title preserves spec meaning within the 70-char limit.
- L3-5 (Low, Accepted): agreed — controller enforces `file.size` in bytes before `parseQuizJson`.
- Security (Step 2): CLEAN, no findings.

## Checks Run
- Spec worked numbers (Node VM): TC1 `parsePoints` (`2.5`, `2`, 4 invalid); TC2 General (8 Q, 12 pts, 3 MC/2 TF/2 short/1 match); TC3 Science (6 Q, 10 pts); TC4–TC10 validation, sanitize, warning, 2-version shuffle & matching letters; TC12–TC14 JSON, student print answer-leak check, filenames.
- Browser (`file://`, Playwright Chromium): Design B shell (`body.tool.hue-text`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden); theme toggle light→dark; keyboard Tab focus; Big 5 (empty title blocked, XSS payload rendered as text); 0 external requests, 0 console/page errors, 0 storage keys; no sideways scroll at 320 / 768 / 1280 px.
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.

Verdict: CLEAN
