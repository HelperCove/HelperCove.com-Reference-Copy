# QA Report — typing-test (batch-10, Step 5 TESTER / RE_VERIFY)
Date: 2026-12-26 | Model: Antigravity (Gemini) | Profile: P0

## Checks run (Playwright headless Chromium on `file://` `src/typing-test.html` + `batch-10-gate.txt`)
- **Gate log:** `GATE EXIT 0` (84/84 passed; `typing-test.html` OK; 39,028 B raw / 13,061 B gzip; `sha256_dist` verified in `manifests/tools.json`).
- **CSP / 0-Net:** Exact P0 CSP (`connect-src 'none'`), 0 external requests, 0 console/page errors, `localStorage`/`sessionStorage` empty.
- **Big 5 inputs & worked numbers:** 25 chars typed (24 correct, 1 wrong) -> `96.0%` accuracy, `338.0` gross WPM, `324.5` net WPM (`0.9 s`), matching 5-char word formula. Empty state graceful; XSS/unicode/newline payload rendered as text with newlines flattened and no script execution; 2,500-char input capped at 2,000; paste event blocked; Enter finishes, Escape resets.
- **Theme / A11y / Responsive:** Light -> dark toggle works; 0 horizontal overflow at 320, 768, 1280 px in both themes; textarea labeled; duration chips `aria-pressed` (`60 s` default).
- **Design B ("Signs"):** `body.tool.hue-text`, `[data-web-only]` hidden on `file://`, all `<details>` closed, footer with ledger link present.
- **Prior findings:** S2 CLEAN (0 findings). L3-1, L3-2, L3-3 (all Low, Accepted in Step 3) reviewed and agreed (loose anchor labels with no runtime impact; instant-finish WPM matches live and stays finite).

## Rubric (Step 5)
| CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| PASS | PASS | PASS | PASS | PASS | N/A | PASS |

## Findings
None.

Verdict: CLEAN
