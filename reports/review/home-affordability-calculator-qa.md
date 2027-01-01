# Step 5 TESTER / RE_VERIFY — Antigravity (Gemini) — 2027-01-01

Checked: `src/home-affordability-calculator.html` in headless Chromium (`file://`) + `python -I scripts/build_and_stamp.py --verify` (OK, 187 pages match).
Fixes verified: S2-1/L3-1 closed (rate `1e-18` -> `$660,596.03`, total `$2,800.00`); S2-2/L3-2 closed (down `1e307` -> cap message); L3-3 Accepted (agreed).
Worked cases 6, 7, 8, 9 match spec. Big 5 inputs, 0 network requests, 0 console/page errors, theme toggle (`light -> dark`), Escape reset, `[data-web-only]` hidden on `file://`, and 320/768/1280 px (no overflow) all pass.

| ID | Sev | Where | Problem | Fix | Status |
| :--- | :-: | :--- | :--- | :--- | :-: |
| Q5-1 | Med | [SEC:helpers] 382; [SEC:messages] 365 | `fillMsg` regex `/\{([a-z]+)\}/g` is lowercase-only, so `{downPct}` in `MSG.pmiNote` renders literally in the UI and copied summary | Allow uppercase letters in `fillMsg` regex (`/\{([a-zA-Z]+)\}/g`) or rename `{downPct}` to `{downpct}` | Open |
| Q5-2 | Med | Zone 2 markup 141-143 | Missing `<body class="hue-money">` tag after `</head>`; browser creates empty `<body>` so Design B `hue-money` class is never applied | Add `<body class="hue-money">` directly after `</head>` | Open |
| Q5-3 | Low | Zone 2 prose 278-282 | Prose omits the 4 spec FAQs (especially PMI impact and pre-approval disclaimer Q&A) | Add the 4 spec FAQs to the prose section | Open |

Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS (35,370 B raw / 11,006 B gzip) · Sync PASS · Redesign FAIL (Q5-2, Q5-1).

Verdict: FAIL 3

---

# Step 6 TESTER / RE_VERIFY (Round 1) — Antigravity (Gemini) — 2027-01-01

Rechecked open QA findings against `reports/review/home-affordability-calculator-diff-r1.md` and `src/home-affordability-calculator.html`:
- **Q5-1 (Med):** Fixed. `fillMsg` regex updated to `/\{([a-zA-Z]+)\}/g`; Node check confirms `MSG.pmiNote` substitutes `{downPct}` (e.g. `13.4%`) with no literal placeholder.
- **Q5-2 (Med):** Fixed. `<body class="hue-money">` is present directly after `</head>`.
- **Q5-3 (Low):** Fixed. All 4 spec FAQs (`Does PMI change the result?`, `Is this a pre-approval?`, `Which debts count in the back-end limit?`, `Do my numbers leave this device?`) are present in the prose section.

Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.

CLEAN
