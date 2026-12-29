# word-to-pdf fixes (Step 3 FIXER, Claude Sonnet, 2026-12-26)
Static edits only; nothing was run (no build, no tests). Verified by re-reading the edited blocks.

- S2-1 (= L3-2) High: `rels`, `numbering`, `abstracts`, `levels`, `styles`, `counters`, `simplified` now use `Object.create(null)`, so a `__proto__` key is a plain key. Fixed.
- S2-2 (= L3-1) High: new `[SEC:count-unit]` counts every table row and cell against MAX_DOCX_BLOCKS (pushBlock uses it too); new MAX_TABLE_COLS = 64 throws toobig; `layoutTable` clamps text width and image scale to at least 1 pt. [LIMIT] note updated. Fixed.
- S2-3 Med: `[SEC:walk]` sdt recursion now has its own `sdtLevel` guard (max 8). `depth` is not bumped, because it also decides "nested table". Fixed.
- S2-4 Low: one paragraph is bounded by the 16 MB part cap and the 2,000-page limit, and the run still ends at the next block yield. Accepted.
- L3-3, L3-4 Low: JSDoc for `[SEC:walk]` and `[SEC:new-page]` now match the code. Fixed.
- L3-5 Low: a table row taller than one page draws past the bottom margin; no small safe change. Accepted.
- S2-4 / Q5-1 Med (Step 6, round 1): `[SEC:wrap-runs]` now counts words and per-character splits per call against new `MAX_WRAP_WORK = 150000` and throws `toobig` (existing message path). Re-read only; not run. Fixed (supersedes the Step 3 Accepted).
- Q5-2 Med (Step 6): footer now has a `data-web-only` "View Audit Ledger" link to `audit/word-to-pdf/AUDIT.md`. Re-read only; not run. Fixed.
- Receipt `reports/word-to-pdf.json`: gate log says OK; not edited. No shared fix needed.
- L3-6 Med: the ledger (F1, F2) says `basedOn` numbering inheritance and `gridSpan` spanning were fixed, but `src/word-to-pdf.html` has no `basedOn` code and only notes `gridSpan` as simplified. Not re-added (feature work, not a smallest safe edit). Accepted; Step 5 QA and Step 9 should treat F1 and F2 as UNVERIFIED.
