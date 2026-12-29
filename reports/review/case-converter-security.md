# case-converter — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-26 · Model: Codex · Static review + isolated Node regex timing.
| ID | Severity | Where | Problem | Fix | Status |
| :-- | :-- | :-- | :-- | :-- | :-- |
| S2-1 | Med | [SEC:parse-affixes]+430 | Lazy middle plus greedy punctuation suffix backtracks quadratically on `a` + `!` repeated + `a`; 10k/20k/40k punctuation took 155/649/2783 ms. Valid 200k input can freeze the main thread. | Replace overlapping regex with linear boundary scans; verify adversarial input at the limit. | Open |
| S2-2 | Med | [SEC:parse-words]+382 | Unanchored greedy uppercase run retries each start on an all-uppercase token with no lowercase ending; 10k/20k/40k letters took 175/539/2114 ms. Input limit permits substantially longer stalls. | Split acronym boundaries with a linear scan or bounded local matching; verify all-uppercase input at the limit. | Open |
Checks: CSP line 25 has the P0 directive string; no network/storage or executable markup sinks found; user output uses textContent/value; clipboard is plain text and download uses fixed DOWNLOAD_NAME with text/plain Blob.
Checks: code-point limit guards conversion; fixed output keys avoid user-controlled object writes; labels, native buttons, status live region and Escape wiring inspected. Number inputs, unit formulas, rounding and numeric finite checks: N/A (text tool).
Scope note: build risk-tag table omits the 38 SEC anchors; anchor grep supplied block locations. Runtime browser/a11y checks and comparison against a separately supplied canonical P0 template were not run.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: Step 3 diff and current fixed security blocks only; no source edits.
| ID | Location | Verification | Current status |
| :-- | :-- | :-- | :-- |
| S2-1 | [SEC:parse-affixes]+429-446 | Linear scan; 200,000-character punctuation case 13.10 ms; 8 examples and 1000 affix parity comparisons passed. | Fixed |
| S2-2 | [SEC:parse-words]+382 | Bounded local regex; 200,000 uppercase characters 2.27 ms; 4 tokenizer examples and 1000 acronym parity comparisons passed. | Fixed |
Node timings at 50k/100k/200k: affix 3.15/6.50/13.10 ms; tokenizer 0.67/1.25/2.27 ms. Isolated function measurements, not browser timings.
No open findings remain in this recheck scope. Full-page/browser checks not repeated. Receipt-only validation condition does not apply.
CLEAN
