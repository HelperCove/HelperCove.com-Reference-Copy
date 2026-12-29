# Step 5 QA (RE_VERIFY) — fraction-calculator
Date: 2026-12-27 | Model: Antigravity (Gemini) | Batch: batch-17 | Gate: batch-17-gate.txt (OK, 31,504 B raw)

## Verification of Prior Findings
- L3-1 / S2-1 (Low, [SEC:parse-input] line 382): Confirmed Fixed. Code uses `DIGITS_RE.test(rawDen) && rawDen.charAt(0) === "-"`; Playwright check with `-5` denominator shows "Denominator for fraction A must be greater than 0."
- L3-2 (Low, [SEC:events-form] line 888): Confirmed Accepted. Escape resets to defaults (`5/6`), matching the HelperCove tool shortcut; rationale agreed.

## Rubric Checks (Playwright headless Chromium on file:// src/fraction-calculator.html)
- 1. CSP/0-Net: PASS — Exact P0 CSP meta; 0 external network requests, 0 console/page errors, 0 storage entries.
- 2. Security: PASS — XSS string `<img src=x onerror=alert(1)>` safely rejected; L3-1/S2-1 closed.
- 3. Big 5: PASS — Empty den (error + results hidden), zero den, negative den (`-5`), 7-digit (`1234567`), div-by-zero (`0/1`), max boundary (`999999/999999 + 1/999999 = 1 1/999999`), worked numbers (`1/2+1/3=5/6 ≈0.833333`, `3/4-1/6=7/12`, `2/3*3/4=1/2`, `5/6÷2/3=1 1/4` & `5/4`, `2 1/2+1 3/4=4 1/4`, `-2 1/3+1=-1 1/3`).
- 4. A11y/Theme: PASS — Light/dark toggle works (`#fff/#111` and `#121212/#fff`, >18:1 contrast); 0 horizontal overflow at 320/768/1280 px; Escape reset and Copy summary status verified.
- 5. Size: PASS — `31,504 B raw / 10,194 B gzip` (from `batch-17-gate.txt` / `manifests/tools.json`, well under budget).
- 6. Sync: N/A — P0 standalone page; no shared files edited.
- 7. Redesign (Design B "Signs"): PASS — `body.tool.hue-text`, `[data-web-only]` hidden on `file://`, footer ledger link + 2 closed `<details>` panels.

Findings: none (0 open). Drafted `reports/fraction-calculator.json`.
Verdict: CLEAN
