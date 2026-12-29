# QA report — date-calculator (batch-08, Step 5 TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-26)

Tested `src/date-calculator.html` in headless Chromium (`file://`) and verified gate log (`reports/review/batch-08-gate.txt`, `ok 37` offline check, `40,726 B raw / 12,111 B gzip`).

- **CSP / 0-Net:** PASS — 0 non-file/non-blob requests, 0 console/page errors, 0 localStorage/sessionStorage items; gate `verify_offline` passed.
- **Security:** PASS — `L3-1` (Low, `[SEC:parse-break] 528`) confirmed Accepted (number input blocks hex/letters; finite integer 0–1,440 bounds hold). No open findings.
- **Big 5:** PASS — blank start date (`Enter a start date.`, `—`), out-of-range dates `1899-01-01`/`2101-01-01`, break `-5` / `1441` / `> shift`, reversed dates, leap day, same date, overnight `22:00–06:00` (`7 h 30 m` / `7.50`), equal times (`0 h 0 m`), no `NaN`/`Infinity`/`undefined`.
- **A11y / Theme:** PASS — `#themeBtn` toggles light/dark (`#fff`/`#111` and `#121212`/`#fff`, > 18:1 contrast); Escape does not reset inside input, resets outside input; download produces `helpercove-date-calculator.txt`.
- **Size:** PASS — `40,726 B raw / 12,111 B gzip` (within 10 MB / 3 MB budget).
- **Sync:** N/A — P0 plain tool, no AI twin or models.
- **Redesign (Design B):** PASS — `body.tool.hue-home`, `.keep` present, footer ledger link + 2 closed `<details>`, `[data-web-only]` hidden on `file://`, no gradients/shadows, 0 px horizontal overflow at 320/768/1280 px in both themes.

Verdict: CLEAN
