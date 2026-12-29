# pdf-to-excel — Step 5 TESTER / RE_VERIFY — 2026-12-28
Reviewer: Codex (QA fallback; Antigravity quota). Scoped Chromium checks on current source; gate log reused (270 passed, exit 0).
Rubric 1 CSP/0-Net: PASS — P2 directives; file worker extraction and localhost page; zero external requests, zero page errors.
Rubric 2 Security: FAIL — Q5-1 resource-budget bypass; Q5-2 accepted rationale contradicted by implementation.
Rubric 3 Big 5: PASS — normal two-page PDF, empty input/file, corrupt PDF, 35-page boundary, adversarial split-item/201-column inputs exercised.
Rubric 4 A11y/Theme: PASS — keyboard Enter advances grid; keyboard theme toggle; no horizontal overflow at 320/768/1280 in both themes; sampled enabled text contrast minima 7.90 light / 9.62 dark.
Rubric 5 Size: PASS — gate/manifest 2,756,997 B raw / 876,859 B gzip, within budgets.
Rubric 6 Sync: UNVERIFIED — source SHA c359ad407e9b4199b54636ef79c7c32d8c56021d143534df4126c782feaeebbd; dist absent locally; receipt copies manifest hash without claiming current-source parity.
Rubric 7 Redesign: PASS — category band, workspace, keep/download/source links, prose, ledger/footer panels; hue-text; file copy hides web-only controls. Visual screenshot inspection not performed.
Worked numbers: extracted -45.20 and 100.50 export as XLSX numeric -45.2 and 100.5; two sheets named Page 1 Table 1 / Page 2 Table 1; $7.50 and 001 remain strings by strictNumber.
Fallback: PASS — actual file:// PDF.js blob-worker extraction/XLSX export; blank-page scan notice; corrupt/empty files report text errors.
L3-2 confirmed Fixed: replacing an extracting 35-page PDF produces the new one-page table with no stale error.
S2-1 partial only: pre-grid row/column caps and pre-conversion table cap verified; 201-column block returns 200 columns and truncatedCols=true.
S2-2/L3-1 acceptance agreed: stale report offsets are explicitly documented; anchors verified by name. L3-3 acceptance agreed as retained product limits, with residual dense-preview risk.
Q5-1 | Med | [SEC:normalize-items]+560–594 / [SEC:extract]+1490 | S2-1 is not closed: one raw item containing 50,002 space-separated tokens returns 50,002 items, exceeding 50,000; no character budget and content.items is already materialized before normalization. Explicit page ranges also enumerate before slicing. | Enforce inner-loop item/character and aggregate budgets before growth, bound range enumeration, surface truncation/error; recheck S2-1. | Open
Q5-2 | Low | [SEC:csv-guard]+985–994; accepted L3-4 | Accepted claim that tab/CR-prefixed formulas bypass guard is false: trimStart makes both tab+=1 and CR+=1 risky; tested true, while -12.50 is false. | Correct the acceptance rationale in a new entry; retain historical rows and existing guard. | Open
Request log: file:// document + local blob worker only; HTTP test requested only its localhost document. No storage API introduced in reviewed blocks.
Receipt is a Step 5 draft; final_signoff remains PENDING. No source edits or full-suite rerun.
Verdict: FAIL 2

## Step 6 TESTER / RE_VERIFY recheck — round 1 — 2026-12-28
Reviewer: Codex (QA fallback; Antigravity quota). Current source includes later round 2 edits; supplied Step 3 diff alone does not describe it.
Q5-1: Reopened, residual Low. Node execution of current normalizeItems: split 50,002-token item -> 6,667 items, truncated true; 49,999 items plus split -> 50,000, true; 30,000 chars -> 20,000, true; exact 2,000,000 chars -> 2,000,000, false; crossing final item -> 2,019,999, false. Page budget is checked before addition and never clipped to remaining capacity. Warning propagation requires truncated, so crossing case misses its warning.
Q5-2: Fixed (record). Round 2 fix notes explicitly correct the tab/CR claim; supplied prior runtime evidence confirms trimStart guards both. Unchanged guard not reread.
Security FAIL; other rubrics not rerun. No browser environment finding supplied. No source edits; source/dist parity remains UNVERIFIED; final_signoff PENDING.
FAIL 1

## Step 6 TESTER / RE_VERIFY recheck — round 2 — 2026-12-28
Reviewer: Codex (QA fallback; Antigravity quota). Scoped diff-r3 recheck; six in-memory Node tests against current normalizeItems.
Q5-1: Fixed, residual Low closed. Crossing final item -> exactly 2,000,000 characters, truncated true; exact page budget -> 2,000,000, false; extra item after exact budget -> 2,000,000, true; 50,002 split tokens -> 6,667 items, true; 30,000 characters -> 20,000, true; 49,999 items plus split -> 50,000, true. Remaining-budget clipping sets the flag immediately. Unchanged warning-path evidence retained; preview not rerun.
Q5-2: Fixed (record retained). Supplied correction and prior runtime evidence confirm trimStart guards tab/CR-prefixed formulas; unchanged guard not reread.
Security PASS within rechecked scope; other rubrics not rerun. No browser environment finding supplied. No source changes; source/dist parity UNVERIFIED; final_signoff PENDING. Receipt schema validation run.
CLEAN
