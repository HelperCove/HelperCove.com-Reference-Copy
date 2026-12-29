# pdf-to-word fixes (Claude Sonnet 5.6, 2026-12-24)

Tests: `scripts/verify_content.spec.js` (20 tests; 14 of the first 19 failed on the old build, all 20 pass now). Full details: `FIXES.CLAUDE.md`.

| ID | State | What changed | How tested |
|---|---|---|---|
| R1 (High) | Fixed | `analyzePage`: every line goes to a column or to a page-spanning run at its own height | cases a-d in preview, .txt, .docx; subheading order; 20,000 random pages with no word lost (old code lost text on 9,330) |
| R2 (Med) | Partly fixed | Filled fields are counted and the page warns that values are not included. Values are still NOT extracted | warning shown for filled text field and ticked box; not shown for empty |

Not rechecked by a second model yet (doc 04: the finder rechecks).

## Check only: live site (read-only, `git show origin/...`, nothing edited)
- `origin/main` `PdfToWordConverter/assets/pdf-word-core.js`: input 1a loses the whole table; 1b loses the titles, dates and table.
- `origin/fix-pdf-word-text-loss` (commit ae797e9, not merged into origin/main): 1a and 1b lose nothing.

## Step 3 FIXER (Claude Sonnet, 2026-12-26) — lead L3-x and security S2-x merged (same six findings)
Verified by: code read only. No shell was available, so `node --check` and the regex timing were NOT run; Step 4 gate and Step 5 QA must run them.
- S2-1 / L3-1 | Fixed | `[SEC:pdf-lexer]` parseValue and `[SEC:content-ops]`: number regex now `^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$` and skipped when token > 128 chars.
- S2-2 / L3-2 | Fixed | `hexToUtf16` reads at most 32 UTF-16 units; `showText` stops at `MAX_SHOW_TEXT_CHARS` (1,048,576). Total CMap chars stay bounded by 65,536 mappings x 32.
- S2-3 / L3-3 | Fixed | `tryTableAt`: `MAX_TABLE_COLS` 64 (first row and after clustering) and `MAX_TABLE_ROWS` 500; past a cap the table stops and lines stay paragraphs.
- S2-4 / L3-4 | Fixed | `Do` charges `ceil(bytes/256)` ticks per call and pauses when due; `skipWS` `%` comment loop ticks per 4 KB.
- S2-5 / L3-5 | Fixed | `parseObjectAt` charges `ceil(scanned/4096)` ticks for the `endstream` scan.
- S2-6 / L3-6 | Fixed | min/max loops replace `Math.*.apply`; `ops` trimmed at the top of each loop turn; `gstack` capped at `MAX_GSTACK` 256.
- R2 | Open | goes to Step 5.

## Step 6 FIXER / DEPENDENT_REVIEW round 1 (Claude Sonnet, 2026-12-26)
Verified by: code read only (no shell, browser or build). Step 7 round 2 must run the PoCs. Receipt reports/pdf-to-word.json: gate log says OK, untouched. No shared fix needed.
- Q5-1 / S2-2 | Fixed | `[SEC:show-text]`: each kept char is charged to `pageTextChars` (2 M) and `docTextChars` (32 M) before `text += ch`; a limit sets `textCapped`, stops later text, and `extractPage` returns `partial=true` (page warning shown).
- Q5-2 / S2-4 | Fixed | `[SEC:content-ops]` Do: adds form length to `pageCopyBytes` (starts at page content length, > 64 MB throws PAGE_BUDGET) and calls `reserveDecoded` before `bytesToLatin1`.
- Q5-3 / R2 | Accepted | warning, count and limitations prose stay; reading widget values and placing them by rectangle is a new feature, not a smallest safe fix.
- Q5-4 | Fixed | footer: `View Audit Ledger` link to audit/pdf-to-word/AUDIT.md, `data-web-only` (hidden in a saved copy).
- Q5-5 | Fixed | Zone 2 CSS: tints and literal slate/blue/amber colours replaced by `--paper*` (white paper, #111111 ink) and tokens; hover/focus use outlines, no tints.
