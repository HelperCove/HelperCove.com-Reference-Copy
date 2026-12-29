# QA report - unix-timestamp-converter (batch-19, Step 5 TESTER / RE_VERIFY)
Model: Antigravity (Gemini) | Date: 2026-12-27 | File: `src/unix-timestamp-converter.html`

## Checks run
- Gate log (`reports/review/batch-19-gate.txt`): `unix-timestamp-converter` built OK (42,343 B raw / 12,575 B gzip, sha `3796132901df`); 2/2 Playwright offline/CSP tests passed; `GATE EXIT 0`.
- Headless Chromium offline (`file://`): 0 external requests, 0 console/page errors, 0 storage/cookies, exact P0 CSP (`connect-src 'none'`).
- Big 5 & worked numbers: empty -> graceful error + hidden results; `0` -> `1970-01-01T00:00:00.000Z`; `-1` ms -> `-1` s / `1969-12-31T23:59:59.999Z`; `1700000000` & `1700000000000` -> `2023-11-14T22:13:20.000Z`; `8640000000000000` ms OK; `8640000000000001` out of range; 25-char epoch, `12.34`, `abc` rejected cleanly; ISO `2023-11-14T22:13:20Z` and `+01:00` -> `1700000000`; `2023-02-29` and 41-char ISO rejected.
- Theme, keyboard & layout: ArrowRight switches tabs (`aria-selected="true"`); Escape resets; theme toggle switches light/dark; 0 horizontal overflow at 320/768/1280 px in both themes; body/output contrast 18.88 (light) / 18.73 (dark).
- Design B: `hue-text` on body, `[data-web-only]` hidden on `file://`, 2 closed footer details panels.

## Prior findings verified
- L3-1 (Low, `[SEC:messages]` L338): `utcZone` indent fixed — confirmed Fixed.
- L3-2 (Low, `[SEC:messages]` L308, L314): fixed wording matches constants — confirmed Accepted.
- Security report (`reports/review/unix-timestamp-converter-security.md`): CLEAN (0 findings).

## Rubric (Step 5)
CSP/0-Net PASS | Security PASS | Big 5 PASS | A11y/Theme PASS | Size PASS | Sync N/A | Redesign PASS

Verdict: CLEAN
