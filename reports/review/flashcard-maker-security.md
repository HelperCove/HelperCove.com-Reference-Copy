# Flashcard Maker — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-27 | Model: Codex | Profile: P0

| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:parse-bulk]+815-831 | CSV quoting preserves formula prefixes (=, +, -, @); imported/pasted cards can become executable spreadsheet formulas when the exported CSV is opened. | Neutralize formula-leading cells, including leading control/whitespace variants, before CSV escaping. | Open |
| S2-2 | Med | [SEC:deck-data]+1051-1063 | String() on JSON field objects such as front:{"toString":null} throws TypeError outside the JSON.parse catch; malformed imports escape validation without a status message. | Validate text field types before coercion and return named MSG errors for invalid fields. | Open |
| S2-3 | Low | [SEC:multiple-choice]+901-925 | Ordinary seen objects treat __proto__ and constructor as already present; four distinct imported answers can incorrectly disable Multiple choice or omit distractors. | Use Set or null-prototype maps for answer membership. | Open |

Checks: CSP at L25 matches the stated P0 profile; static sink search found no HTML/code evaluation, storage or network APIs. Dynamic text uses textContent/text nodes; imported images restrict schemes to raster data URLs; download names use fixed prefixes and dates.
Limits: bulk/file/import/card/image caps are named; typing distance is bounded. No numeric form inputs or unit conversions; Number(e.key) is restricted to 1-4 before conversion. Labels/ARIA and global keyboard wiring checked statically.
Verification: Node reproduced preserved CSV formula prefixes, JSON-object coercion TypeError, and only two counted answers from four distinct prototype-key samples. These were focused language-level reproductions, not browser tests.
Scope limitation: build tag table lists risk-tag locations but omits the 26 [SEC:] anchors; scoped review used its named zones/hot spots and anchor/sink searches. No browser, clipboard, picker or print-dialog run.
Fixes: none.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
| Finding | Source | Recheck result | Status |
| --- | --- | --- | --- |
| S2-1 / L3-1 | [SEC:parse-bulk]+815-820 | Formula prefixes after space/tab/CR/LF get an apostrophe; ordinary signed numbers preserved. 13 focused assertions passed. | Fixed |
| S2-2 | [SEC:deck-data]+1052-1065 | Object/array card text rejected before String(); non-string deck names default safely. 16 focused assertions passed. | Fixed |
| S2-3 | [SEC:multiple-choice]+900-932 | Both seen maps have null prototypes; reserved answer keys count and remain available as distractors. 5 focused assertions passed. | Fixed |
Verification: source inspection against Step 3 diff and 34 Node assertions reproducing the changed expressions; no full parser integration or browser run. No receipt-only fix present. Source unchanged.
CLEAN
