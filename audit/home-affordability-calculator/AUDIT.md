# AUDIT REPORT — Home Affordability Calculator (`home-affordability-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `DRAFT`
- **Version:** `v2.0.0`
- **Batch:** `batch-36` (plan `todo/batch-36.md`, status `todo/batch-36-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER / BLIND_AUDIT; FAIL 2, FIXER / DEPENDENT_REVIEW; FIXED 2)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; FAIL 3)` → `Codex (Step 7 SECURITY / RE_VERIFY round 1; FAIL 1)` → `Codex (Step 7 SECURITY / RE_VERIFY round 2; CLEAN)` → `Antigravity (Gemini) (Step 6 TESTER / RE_VERIFY round 1; CLEAN)` → PR + CI: `n/a - no PR review; PR #32 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FIXED 2 · 4 Gate OK · 5 QA FAIL 3 · 6 Fix FIXED 4 · 7 Recheck CLEAN (Security round 2; QA round 1) · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `35,750 B raw / 11,262 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `6eb5f803379a1fe1b6d97747ae755d43486a187d46b5d8be00757182e09250f6`
- **Last Updated:** `2027-01-01`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2027-01-01 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |
| 2 | 2 | 2027-01-01 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | Entry #2 |
| 3 | 3 | 2027-01-01 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | Entry #3 |
| 3 | 4 | 2027-01-01 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 2 | Entry #4 |
| 5 | 5 | 2027-01-01 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | PASS | FAIL | FAIL 3 | Entry #5 |
| 7 | 6 | 2027-01-01 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | Entry #6 |
| 6 | 7 | 2027-01-01 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 4 | Entry #7 |
| 7 | 8 | 2027-01-01 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #8 |
| 6 | 9 | 2027-01-01 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | PASS | PASS | CLEAN | Entry #9 |
| 8 | 10 | 2027-01-01 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #10 |
| 9 | 11 | 2027-01-01 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #11 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | S2-1 / L3-1 | Med | [SEC:compute-pi] 411-420; [SEC:solve] 617-620 | P&I divisor via expm1/log1p with loan/n fallback; solver refuses non-finite figures | Node: rate 1e-18 gives $660,596.03 = rate 0; cases 1-2, 6-8 unchanged | 1 | Fixed |
| 2 | 3 | S2-2 / L3-2 | Med | [SEC:constants] 340; [SEC:validate] 561-591 | MONEY_MAX 1e12 cap on income, debts, down, insurance, HOA with MSG.tooBig | Node: down 1e307 gives the cap message; down 1e12 gives no-payment message | 1 | Fixed |
| 3 | 3 | L3-3 | Low | [SEC:events-form] 887 | none; input and change both recalculate, result identical and cheap | Accepted: no defect | 1 | Accepted |
| 4 | 7 | S2-1 / L3-1 | Med | [SEC:compute-pi] 418-422; [SEC:solve] 619 | none; rechecked stable divisor and finite-result gate | Node: rate 1e-18 equals zero-rate price $660,596.03; zero principal pays 0; cases 6-8 match | 1 | Fixed |
| 5 | 7 | S2-2 / L3-2 | Med | [SEC:constants] 340; [SEC:validate] 563-590 | none; overflow prevented by an unspecified 1e12 dollar cap, so spec adherence remains unresolved | Node: down 1e307 rejected; tax 0 and down 1e12 succeeds, down 1e12+1 rejected | 1 | Open |
| 6 | 6 | S2-2 | Med | [SEC:round] 513-518; [SEC:format] 530-537; [SEC:validate] | Removed MONEY_MAX cap and MSG.tooBig; safe cent rounding and BigInt whole-part format | Node: down 1e12+1 and 1e307 succeed with plain digits, no $Infinity | 1 | Fixed |
| 7 | 6 | Q5-1 | Med | [SEC:helpers] fillMsg 383 | regex now accepts uppercase letters | Node: pmiNote has no literal {downPct} | 1 | Fixed |
| 8 | 6 | Q5-2 | Med | Zone 2 142 | added body tag with class hue-money after head | source check | 1 | Fixed |
| 9 | 6 | Q5-3 | Low | Zone 2 prose | added 4 FAQ items | source check | 1 | Fixed |
| 10 | 7 | S2-2 / L3-2 | Med | [SEC:round] 521-526; [SEC:format] 537-545; [SEC:validate] 570-604 | none; removed cap and safe formatting verified | Node: down 1e12, 1e12+1, 1e25 and 1e307 with tax 0 succeed; half-up and large finite boundary assertions pass | 2 | Fixed |
| 11 | 7 | Q5-1 | Med | [SEC:helpers] 388-391 | none; uppercase token replacement and own-property guard verified | Node: downPct becomes 25%; unknown inherited token remains literal | 2 | Fixed |
| 12 | 6 | Q5-1 | Med | [SEC:helpers] 388-391; [SEC:messages] 371 | none; rechecked fillMsg uppercase regex on MSG.pmiNote | Node: fillMsg substitutes {downPct} -> 13.4%, no literal token | 1 | Fixed |
| 13 | 6 | Q5-2 | Med | Zone 2 142 | none; rechecked <body class="hue-money"> directly after </head> | Node source check: </head><body class="hue-money"> present | 1 | Fixed |
| 14 | 6 | Q5-3 | Low | Zone 2 prose 284-291 | none; rechecked 4 spec FAQs in prose section | Node source check: all 4 FAQ headings and answers present | 1 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2027-01-01`)

- **Action Taken:** Built `src/home-affordability-calculator.html` (974 lines, 53,075 bytes raw, 15,278 bytes gzip) from the spec `home-affordability-calculator.md`: P0 CSP page, Design B "Signs" shell (`hue-money`, Money category), plain JavaScript with no library. Zone 3 keeps `parseNumber`, `monthlyPayment`, `loanFromPayment`, `housingCeiling`, `monthlyCost`, `maxLoanForPayment`, `roundCents`, `formatMoney`, `formatPct`, `validateInputs`, `solveAffordability`, `formatSummary`; Zone 4 wires live recalculation, the Estimate submit, Reset, Copy summary, the custom term field, the theme toggle, Escape reset and the file:// web-only hiding. Wrote `reports/review/home-affordability-calculator-build.md`.
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net UNVERIFIED (exact P0 meta line present; no network code; no browser run); Security UNVERIFIED; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED (53,075 bytes raw / 15,278 gzip); Sync UNVERIFIED; Redesign UNVERIFIED. Verdict: DRAFT.
- **Handoff Notes for Next Step:** Step 2 `SECURITY` / `BLIND_AUDIT` (Codex): check `[SEC:parse-number]` (regex and comma strip), `[SEC:validate]` ranges, `[SEC:binary-search]` bounds and monotonic PMI step at LTV 0.8, `[SEC:format]`/`roundCents`, and the DOM copy fallback in `[SEC:controller]`. One [ASSUME] (PMI cutoff 0.8 vs the spec formula's "< 0.8"; test case 6 expects PMI at a 7.8% down payment) and the [DECISION] notes need a reviewer's eye (tie label, zero-loan over ceiling message, whole-year custom term, `loan-calculator.html` link target because the spec name `loan-amortization-calculator` has no page). Node smoke ran 49/49 checks covering spec test cases 1–9. Browser flow, copy and 320 px layout are UNVERIFIED.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2027-01-01`)

- **Action Taken:** Audited all 21 SEC blocks against the build spec; checked P0 CSP, sinks, parsing, numeric validation, formulas, limits, rounding, defaults, labels, keyboard handlers and copy/download behavior. Wrote `reports/review/home-affordability-calculator-security.md`.
- **Fixes:** none.
- **Findings:** S2-1 (Med): tiny positive rates produce non-finite payments and a successful invalid result. S2-2 (Med): accepted large finite down payments overflow cent rounding and break currency formatting. Both Open.
- **Rubric Findings:** CSP/0-Net UNVERIFIED (static P0 and no network/storage code confirmed; browser not run); Security FAIL; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED; Sync UNVERIFIED; Redesign UNVERIFIED. Verdict: FAIL 2.
- **Verification:** Node on extracted Zone 3 confirmed worked cases 1–3 and 6–8 and reproduced both findings. Rate 0.000000000000000001 returns ok:true with NaN payment/total; down payment 1 followed by 307 zeros with tax 0 formats as $Infinity.undefined. No source edits or network requests.
- **Handoff Notes for Next Step:** Step 3 must write its blind lead findings before reading the security report, then address S2-1 and S2-2 and run their concrete examples. PMI cutoff follows spec prose/worked cases; formula sign conflicts in the spec. Browser/layout/copy remain UNVERIFIED.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2027-01-01`)

- **Action Taken:** Read the spec, build report and page Zones 3-4 plus head/markup; wrote `reports/review/home-affordability-calculator-lead.md` before opening the security report. Page matches spec for inputs, formulas, messages, SEO, CSP.
- **Fixes:** none in this role.
- **Findings:** L3-1 (Med, tiny rate gives NaN), L3-2 (Med, huge money overflows formatting), L3-3 (Low). Same defects as S2-1 and S2-2.
- **Rubric Findings:** Security FAIL; all other columns UNVERIFIED (no browser run). Verdict: FAIL 2.
- **Handoff Notes for Next Step:** FIXER applies L3-1 and L3-2.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2027-01-01`)

- **Action Taken:** Fixed L3-1/S2-1 and L3-2/S2-2 in `src/home-affordability-calculator.html`; accepted L3-3. Wrote `reports/review/home-affordability-calculator-fixes.md`.
- **Fixes:** Fix #1, #2 Fixed; Fix #3 Accepted.
- **Findings:** none open.
- **Rubric Findings:** all columns UNVERIFIED except as earlier rows; Verdict: FIXED 2.
- **Verification:** Node on extracted Zone 3: cases 1-2 and 6-8 unchanged; rate 1e-18 equals rate 0; down 1e307 rejected with message. Temp script `hac-t.js` left in the system temp folder (delete was not permitted).
- **Handoff Notes for Next Step:** Step 4 gate and Step 5 QA: browser, layout, themes, 320 px, copy, file:// mode remain UNVERIFIED.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2027-01-01`)

- **Action Taken:** Ran Playwright browser QA on `src/home-affordability-calculator.html` (`file://`), verified `build_and_stamp.py --verify` (OK), verified Step 3 fixes (S2-1/L3-1, S2-2/L3-2 closed; L3-3 Accepted agreed), tested Big 5 inputs, worked spec cases 6–9, theme toggle, Escape reset, 320/768/1280 px viewports, and Design B shell. Wrote `reports/review/home-affordability-calculator-qa.md` and drafted `reports/home-affordability-calculator.json`.
- **Fixes:** none (QA step).
- **Findings:** Q5-1 (Med, `[SEC:helpers]` 382): `fillMsg` regex `/\{([a-z]+)\}/g` leaves `{downPct}` unreplaced in `MSG.pmiNote`. Q5-2 (Med, Zone 2 141-143): missing `<body class="hue-money">` tag after `</head>`. Q5-3 (Low, Zone 2 278-282): prose omits the 4 spec FAQs.
- **Rubric Findings:** CSP/0-Net PASS; Security PASS; Big 5 PASS; A11y/Theme PASS; Size PASS; Sync PASS; Redesign FAIL. Verdict: FAIL 3.
- **Handoff Notes for Next Step:** Step 6 Fix must address Q5-1 (`fillMsg` regex or `{downpct}`), Q5-2 (add `<body class="hue-money">`), and Q5-3 (add 4 spec FAQs or accept with reason), then Step 7 Recheck.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2027-01-01`)

- **Action Taken:** Round 1 recheck limited to Step 3 changed security blocks for S2-1/L3-1 and S2-2/L3-2. Read the source diff first and fixes tail; appended the security recheck. No source edits.
- **Fixes:** none. Fix Log #4 confirms S2-1 Fixed; #5 reopens S2-2 for the limit introduced by its fix.
- **Findings:** S2-1 Fixed. S2-2 Open (Med): MONEY_MAX 1e12 is not a spec-defined dollar limit. The original instructions require exact spec limits and no invented numbers; the spec permits down payments above 1e9 without this ceiling. Resolve rounding/formatting safely for accepted finite amounts without adding this arbitrary limit, or obtain an explicit spec revision.
- **Verification:** Node assertions: rate 0.000000000000000001 gives price $660,596.03 and total $2,800.00, matching rate 0; zero-principal payment is 0; worked cases 6-8 match. Original huge-down reproduction (1 followed by 307 zeros, tax 0) is rejected by the cap. With tax 0, down 1e12 gives price $1,000,000,446,167.57 and total $2,800.00; down 1000000000001 is rejected. No temp files created.
- **Rubric Findings:** Security FAIL; other columns UNVERIFIED in this focused recheck. Verdict: FAIL 1. This does not overwrite prior broader QA results.
- **Handoff Notes for Next Step:** Resolve S2-2 spec mismatch and outstanding Step 6 QA fixes, then repeat recheck. The ledger has no Step 6 row; this Step 7 round was explicitly requested. Q5-1 through Q5-3 were outside this security recheck. Receipt-only validation does not apply.

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2027-01-01`)

- **Action Taken:** Fixed S2-2 (cap removed; safe cent rounding and BigInt formatting), Q5-1, Q5-2, Q5-3 in `src/home-affordability-calculator.html`. Appended round 1 to `reports/review/home-affordability-calculator-fixes.md`.
- **Fixes:** Fix #6-#9 Fixed.
- **Findings:** none open.
- **Verification:** Node on extracted Zone 3 (results in the fixes report). Browser checks UNVERIFIED. Temp script hac-r1.js left in the system temp folder.
- **Handoff Notes for Next Step:** Step 7 recheck of S2-2 and Q5-1 to Q5-3.

### Entry #8 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2027-01-01`)

- **Action Taken:** Round 2 recheck of changed security blocks for S2-2/L3-2 and Q5-1; read diff-r1 first and fixes tail. Appended security recheck and Fix Log #10-#11. No source edits.
- **Fixes:** none; rechecked findings Fixed.
- **Findings:** S2-2/L3-2 Fixed: invented dollar cap removed; finite large values format without overflow or exponent text. Q5-1 Fixed: mixed-case placeholders resolve with the own-property guard retained.
- **Verification:** Node assertions on extracted pure logic: down 1e12 and 1e12+1 with tax 0 accepted, prices $1,000,000,446,167.57 and $1,000,000,446,168.57; down 1e25 and 1e307 accepted with plain grouped digits and total $2,800.00. formatMoney(2.005)=$2.01; formatMoney(386845.465)=$386,845.47; 1e21 exponent boundary and 1e13+0.125 half-up passed. roundCents and formatMoney stay finite/well-formed at 1e13, 1e21, 1e307 and Number.MAX_VALUE. PMI note substitutes downPct=25%; inherited unknown constructor token is untouched. No temporary files created.
- **Rubric Findings:** Security PASS for this focused recheck; other columns UNVERIFIED. Verdict: CLEAN.
- **Handoff Notes for Next Step:** Security findings are closed. Q5-2/body and Q5-3/FAQs need the appropriate QA recheck; browser/layout were outside this security scope. Receipt-only validation does not apply because source security fixes changed.

### Entry #9 — Step 6 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2027-01-01`)

- **Action Taken:** Round 1 QA recheck of Q5-1, Q5-2, and Q5-3 against `reports/review/home-affordability-calculator-diff-r1.md` and `src/home-affordability-calculator.html`. Appended recheck section to `reports/review/home-affordability-calculator-qa.md`, updated `reports/home-affordability-calculator.json`, and appended Fix Log #12–#14. No source edits.
- **Fixes:** none; rechecked findings Fixed.
- **Findings:** Q5-1 Fixed (`fillMsg` regex `/\{([a-zA-Z]+)\}/g` substitutes `{downPct}` cleanly in `MSG.pmiNote`); Q5-2 Fixed (`<body class="hue-money">` present directly after `</head>`); Q5-3 Fixed (all 4 spec FAQs added to prose section).
- **Verification:** Node checks on `src/home-affordability-calculator.html`: `fillMsg(MSG.pmiNote, { downPct: "13.4%" })` substitutes `{downPct}` with no literal token; `</head>` followed by `<body class="hue-money">` verified; all 4 FAQ `<h3>` headings (`Does PMI change the result?`, `Is this a pre-approval?`, `Which debts count in the back-end limit?`, `Do my numbers leave this device?`) verified.
- **Rubric Findings:** CSP/0-Net PASS; Security PASS; Big 5 PASS; A11y/Theme PASS; Size PASS; Sync PASS; Redesign PASS. Verdict: CLEAN.
- **Handoff Notes for Next Step:** All Security and QA findings are closed. Ready for Step 8 PR.

- **Re-sign-off (batch-36 CI fix, Freebuff (Buffy), 2027-01-01):** receipt `reports/home-affordability-calculator.json` `sha256_dist` `5822ac82b124` -> `6eb5f803379a`; reason: audit receipt header refresh in src/home-affordability-calculator.html after README count fix (batch-36 CI failure); proof: `reports/review/fix-batch36-ci.md`. Status comes from `scripts/build_and_stamp.py`.

### Entry #10 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2027-01-01`)
- **Action Taken:** Pull request #32 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/32), head commit `13ada4d82858`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-36-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #11 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2027-01-01`)
- **Action Taken:** Read the ledger rows and tail, the lead/security/qa/fixes reports, `reports/review/batch-36-gate.txt` (GATE EXIT 0, 403 passed, verify OK; Step 2-7 INTEGRITY OK lines), `reports/review/batch-36-pr.md` (PR #32, CI build-and-verify SUCCESS, Verdict n/a), `reports/token-log.tsv` and the receipt. No source read or edited.
- **Checks:** Rubric rows 1-7 have verdicts from models that did not fix the page (Codex security, Antigravity (Gemini) QA; fixer Claude Sonnet). S2-1/L3-1 Fixed (Fix #4); S2-2/L3-2 reopened in r1 (Fix #5 Open), fixed in Step 6 (Fix #6) and rechecked Fixed in r2 (Fix #10); Q5-1, Q5-2, Q5-3 Fixed and rechecked by Codex/Gemini (Fix #11-#14); L3-3 Accepted with reason. No open High/Med. Step 8 row matches `8 PR n/a`. Token log lines present for Steps 2, 3, 5, 7 r1, 6 r1, 7 r2, 6 QA r1. No integrity breach. Note: Entry #7 says a temp script was left in the system temp folder (outside the repo; not a repo breach).
- **Sync:** Snapshot SHA updated to the re-signed dist hash `6eb5f803379a` (receipt; CI on head `13ada4d82858`). Receipt `findings` counts synced to the ledger (6 findings: 5 Fixed, 1 Accepted; 2 fix rounds).
- **Verdict:** PASS.
- **Handoff Notes for Next Step:** Step 10 Close.
