# QA Report — Time Card Calculator (`time-card-calculator`, batch-38, Step 5, 2027-01-01)

- Role: Step 5 `TESTER` (`RE_VERIFY`), Model: `Antigravity (Gemini)` (Flash-class, P0 plain page).
- Gate & build: `batch-38-gate.txt` 423 passed (GATE EXIT 0); `python -I scripts/build_and_stamp.py --verify` OK (`sha256_dist` `98729dfbb0c2d045c2cdad9dc1c1635f1ca86623643c0011dc9a13e59376148e`, 38,244 B raw / 11,651 B gzip).
- Fix verification:
  - `L3-1` (Low, Fixed): confirmed `let otMin` at `src/time-card-calculator.html:513`.
  - `S2-1` (Med, Fixed): confirmed `payTotal = roundCents(rawRegular + rawOt)` at `src/time-card-calculator.html:525`; Node edge case (00:00–00:02, threshold 1/60 h, mult 1, rate $1) returns `$0.03`.
  - `L3-2` (Low, Accepted): agreed — spec silent on overlap / >24 h two-shift days.
  - `S2-2` (Med, Accepted): agreed — named `[LIMIT]` constants with field messages; spec silent on caps.
- Spec math & Big 5 (Node on Zone 3): all 10 spec test cases PASS (t1 39.5 h, t2 $790.00, t3 40 reg / 5 OT / $950.00, t4 8 h overnight, t5 7.75 h rounded 15 min, t6 8 h split, t7 break > shift flag + 0, t8 missing clock-out flag, t9 daily OT 6 h / reg 40 h, t10 $159.26); Big 5 (empty week, negative break, XSS string, rate > 100000, equal start/end) handled cleanly.
- Browser, Design B & A11y (Playwright `file://`): 0 console/page errors, 0 external requests, P0 CSP `connect-src 'none'`, `body.tool.hue-text`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden, no sideways overflow at 320/768/1280 px, theme toggle light/dark works, keyboard Tab focuses controls, SEO title/description, OT disclaimer note and all 4 FAQs match spec.
- Rubric (1–7): CSP/0-Net PASS | Security PASS | Big 5 PASS | A11y/Theme PASS | Size PASS | Sync PASS | Redesign PASS.
- Findings: none.

Verdict: CLEAN
