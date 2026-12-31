# AUDIT REPORT — PDF to Word Converter (`pdf-to-word`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS` (wave-rebuild-2026-12-29 Step 9 final sign-off PASS)
- **Version:** `v2.0.0`
- **Batch:** `wave-rebuild-2026-12-29` (owner-ordered Wave 1 + Wave 2 rebuild; plan `hc-progress/TOOL-PRIORITY-PLAN.md`)
- **Current Lineage:** Rebuilt by `Freebuff Desktop (Step 1 BUILDER)` → Security review by `Freebuff Desktop subagent (Step 2 SECURITY; CLEAN)` → Lead review by `Freebuff Desktop subagent (Step 3 REVIEWER; CLEAN)` → Fixed by `Freebuff Desktop (Step 3/6 FIXER; FIXED 0)` → QA by `Freebuff Desktop subagent (Step 5 TESTER; CLEAN)` → PR Review by `n/a (direct push to main)` → Final Sign-off by `Freebuff Desktop auditor (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security CLEAN · 3 Lead+Fix CLEAN (FIXED 0; 0 Accepted) · 4 Gate OK (304 passed; GATE EXIT 0; hc-progress/gate-evidence/gate-2026-12-29-wave-rebuild.txt) · 5 QA CLEAN · 6 Fix n/a · 7 Recheck n/a · 8 PR n/a (direct push to main) · 9 Final PASS (Entry #18) · 10 Close OK`
- **Dist Size:** `139,631 B raw / 40,540 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (exact `P0`, `pdf-to-word`):** `PASS` (wave-rebuild QA: exact CSP string, 0 extra requests, 0 storage, 0 CSP violations)
- **Redesign (Design B "Signs"):** `PASS` (wave-rebuild QA: shell, footer panels, theme, 320/768/1280 layout, saved `file://` copy)
- **SHA-256 (`dist/`):** `0d2c4ee7c92ef9c4b5dda75315b74c13740f923a9d7edd71fc9dbb042640dd6f`
- **Last Updated:** `2026-12-29` (Step 9 FINAL_SIGNOFF / SIGN_OFF, Entry #18)

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-24 | BUILDER | SELF_SMOKE | Freebuff (backfilled from build report; not re-run) | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |
| 2 | 2 | 2026-12-26 | SECURITY | BLIND_AUDIT | Antigravity (Gemini) | PASS | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 6 | Entry #2 |
| 3 | 3 | 2026-12-26 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 6 | Entry #3 |
| 3 | 4 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 6 | Entry #4 |
| 5 | 5 | 2026-12-26 | TESTER | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | PASS | PASS | FAIL | FAIL 5 | Entry #5 |
| 7 | 6 | 2026-12-26 | SECURITY | RE_VERIFY | Antigravity (Gemini) | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | Entry #6 |
| 6 | 7 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 4 | Entry #7 |
| 7 | 8 | 2026-12-26 | SECURITY | RE_VERIFY | Antigravity (Gemini) | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #8 |
| 6 | 9 | 2026-12-26 | TESTER | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #9 |
| 6 | 10 | 2026-12-26 | TESTER | RE_VERIFY | Codex | PASS | PASS | PASS | PASS | PASS | PASS | PASS | CLEAN | Entry #10 |
| 8 | 11 | 2026-12-26 | PR_REVIEWER | PR_REVIEW | GitHub Copilot (skipped by owner; n/a) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #11 |
| 9 | 12 | 2026-12-26 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #12 |
| 1 | 13 | 2026-12-29 | BUILDER | SELF_SMOKE | Freebuff Desktop | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #13 |
| 2 | 14 | 2026-12-29 | SECURITY | BLIND_AUDIT | Freebuff Desktop subagent | PASS | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #14 |
| 3 | 15 | 2026-12-29 | REVIEWER | BLIND_AUDIT | Freebuff Desktop subagent | PASS | PASS | UNVERIFIED | UNVERIFIED | PASS | PASS | UNVERIFIED | CLEAN | Entry #15 |
| 5 | 16 | 2026-12-29 | TESTER | RE_VERIFY | Freebuff Desktop subagent | PASS | PASS | PASS | PASS | PASS | PASS | PASS | CLEAN | Entry #16 |
| 8 | 17 | 2026-12-29 | PR_REVIEWER | PR_REVIEW | n/a (direct push to main) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #17 |
| 9 | 18 | 2026-12-29 | FINAL_SIGNOFF | SIGN_OFF | Freebuff Desktop auditor | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #18 |

Next: Step 10 Close. Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| F1 | pre | R1 | High | two-column branch of `analyzePage` (`[SEC:tables]` area) | every line kept: 3+ cell lines and failed wideLeft/wideRight lines go through `analyzeLines` in vertical order; full-width lines ordered in place | `reports/review/pdf-to-word-fixes.md` (20 content tests); Step 5 QA recheck pending | pre | Fixed |
| F2 | 3 | S2-1 / L3-1 | High | `[SEC:pdf-lexer]` parseValue, `[SEC:content-ops]` | number regex made unambiguous; skipped for tokens > 128 chars | code read only; node --check and timing not run, Step 4/5 to run | 1 | Fixed |
| F3 | 3 | S2-2 / L3-2 | High | `[SEC:cmap]` hexToUtf16, `[SEC:show-text]` | CMap destination <= 32 UTF-16 units; shown string cut at `MAX_SHOW_TEXT_CHARS` | code read only; not run | 1 | Fixed |
| F4 | 3 | S2-3 / L3-3 | High | `[SEC:tables]` tryTableAt | `MAX_TABLE_COLS` 64, `MAX_TABLE_ROWS` 500 | code read only; not run | 1 | Fixed |
| F5 | 3 | S2-4 / L3-4 | Med | `[SEC:content-ops]` Do, `[SEC:pdf-lexer]` skipWS | Do charges bytes/256 ticks; comment loop ticks per 4 KB | code read only; not run | 1 | Fixed |
| F6 | 3 | S2-5 / L3-5 | Med | `[SEC:xref]` parseObjectAt | `endstream` scan charged bytes/4096 ticks | code read only; not run | 1 | Fixed |
| F7 | 3 | S2-6 / L3-6 | Low | `[SEC:lines]`, `[SEC:content-ops]` | loops replace Math.*.apply; ops trim per loop turn; `MAX_GSTACK` 256 | code read only; not run | 1 | Fixed |
| F8 | 5 | R1 | High | [SEC:analyze-page] L2921-3007 | Confirmed existing fix; no source edit: all words retained in four layout-loss fixtures | Codex Node extraction/layout/TXT/DOCX checks; reports/review/pdf-to-word-qa.md | pre | Fixed |
| F9 | 5 | S2-1 / L3-1 | High | [SEC:pdf-lexer] L1346; [SEC:content-ops] L2418 | Confirmed existing unambiguous number regex and 128-char guard | Codex: 8 MB digit-run token and 60 KB content token complete in 84 ms | 1 | Fixed |
| F10 | 5 | S2-2 / L3-2 | High | [SEC:show-text] L2366-2385 | Reopened as Q5-1: per-string cap silently truncates; expanded output has no shared memory/character charge | Codex: complete 160,863 B PDF -> 4,194,432 chars / 8,533 ticks, partial=false | 1 | Reopened |
| F11 | 5 | S2-3 / L3-3 | High | [SEC:tables] L2732-2768 | Confirmed existing 64-column / 500-row caps; excess lines remain paragraphs | Codex: 600-row case stops at 500 and retains B599; 65-column first row rejected; growth stops at 64 | 1 | Fixed |
| F12 | 5 | S2-4 / L3-4 | Med | [SEC:content-ops] L2474-2486; [SEC:pdf-lexer] L1171-1174 | Reopened as Q5-2: Do/comment ticks confirmed, but repeated Form copies bypass page/document reservations | Codex: complete PDF copies 65 MiB on one page with no limit stop; decodedTotal only 1,049,356 B; 1 MiB comment charged 258 ticks | 1 | Reopened |
| F13 | 5 | S2-5 / L3-5 | Med | [SEC:xref] L1779-1782 | Confirmed existing endstream scan charge for present and missing terminators | Codex: 1 MiB scans cost 263/262 ticks; missing terminator throws | 1 | Fixed |
| F14 | 5 | S2-6 / L3-6 | Low | [SEC:lines] L2608-2618; [SEC:content-ops] L2407, L2424 | Confirmed existing extrema loops, operand trimming and graphics-stack cap | Codex: 150k-item line retains all chars; 10k q/Q and 12k operands finish with sentinel text | 1 | Fixed |
| F15 | 5 | R2 | Med | [SEC:form-fields] L2255-2274; [SEC:extract-page] L2309 | Reopened as Q5-3: warning/count confirmed, but values are still omitted; no acceptance recorded | Codex: filled Jane Doe and Yes fields count 2; extracted text only Name: | 1 | Reopened |
| F16 | 7 | S2-1 | High | [SEC:pdf-lexer] L1346; [SEC:content-ops] L2418 | Rechecked Step 3 fix (no edit): unambiguous number regex + 128-char guard confirmed | Antigravity (Gemini) Node PoC: 1 MB digit-run+char completes in 6.0 ms | 1 | Fixed |
| F17 | 7 | S2-2 | High | [SEC:cmap] L1456-1461; [SEC:show-text] L2366-2392 | Rechecked Step 3 fix (no edit): `hexToUtf16` 32-unit cap confirmed, but `showText` still lacks shared page/doc output budget and silently cuts at 1,048,576 chars (`partial=false`); matches Q5-1 | Antigravity (Gemini) Node PoC: 164 KB PDF -> 5,242,880 chars / 10,529 ticks, `partial=false` | 1 | Reopened |
| F18 | 7 | S2-3 | High | [SEC:tables] L2732-2760 | Rechecked Step 3 fix (no edit): `MAX_TABLE_COLS=64` and `MAX_TABLE_ROWS=500` caps confirmed | Antigravity (Gemini) Node PoC: 600 shifting-x rows in 20.3 ms (64 cols, 63 rows) | 1 | Fixed |
| F19 | 7 | S2-4 | Med | [SEC:content-ops] L2474-2477; [SEC:pdf-lexer] L1171-1174 | Rechecked Step 3 fix (no edit): comment 4 KB tick and `Do` tick confirmed, but repeated cached Form `Do` still bypasses `MAX_PAGE_CONTENT` and `reserveDecoded`; matches Q5-2 | Antigravity (Gemini) Node PoC: 70x 1 MiB Form `Do` copies 70 MiB on 1 page (`decodedTotal=1,049,558 B`, 305,465 ticks) | 1 | Reopened |
| F20 | 7 | S2-5 | Med | [SEC:xref] L1778-1782 | Rechecked Step 3 fix (no edit): `parseObjectAt` `endstream` scan budget charge confirmed | Antigravity (Gemini) Node PoC: 1 MiB scan = 262 ticks | 1 | Fixed |
| F21 | 7 | S2-6 | Low | [SEC:lines] L2608-2618; [SEC:content-ops] L2407, L2424 | Rechecked Step 3 fix (no edit): min/max loops, top-of-loop `ops` trim, `MAX_GSTACK=256` confirmed | Antigravity (Gemini) Node PoC: 150k-item line completes (`x1=150000`) | 1 | Fixed |
| F22 | 6 | Q5-1 / S2-2 | High | [SEC:show-text], [SEC:limits], [SEC:extract-page] | each kept character is charged to per-page (`MAX_PAGE_TEXT_CHARS` 2 M) and per-document (`MAX_DOC_TEXT_CHARS` 32 M) counters before `text += ch`; on a limit `textCapped` stops all further text and the page is returned `partial=true` (existing MSG.PARTIAL_PAGE warning) | code read only; no shell or browser run; Step 7 round 2 to re-run the 160,863 B PoC | 2 | Fixed |
| F23 | 6 | Q5-2 / S2-4 | Med | [SEC:content-ops] Do, [SEC:extract-page] | every Form `Do` adds its decoded length to `pageCopyBytes` (starts at page content length; > 64 MB throws `MSG.PAGE_BUDGET`) and calls `reserveDecoded` before `bytesToLatin1` | code read only; not run; Step 7 round 2 to re-run the 65x 1 MiB PoC | 2 | Fixed |
| F24 | 6 | Q5-3 / R2 | Med | [SEC:form-fields] L2255-2274; [SEC:extract-page] | no code change. Accepted: values are counted and the page warns (`MSG.FORM_SKIPPED`) and the limitations prose says so; reading widget values and placing them by rectangle is a new feature, not a smallest-safe fix. Revisit in a later feature batch | Codex Q5 confirmed warning and count; no new test | 2 | Accepted |
| F25 | 6 | Q5-4 | Med | HTML footer | added `View Audit Ledger` link to `audit/pdf-to-word/AUDIT.md` (GitHub URL, `rel="noopener noreferrer"`, `data-web-only` so a saved copy hides it) | code read only; not run | 2 | Fixed |
| F26 | 6 | Q5-5 | Med | Zone 2 CSS (`--paper*`, `.canvas-wrap`, `.doc-preview` rules) | tints and slate/blue/amber literals removed: paper stays white with black ink (`--paper-ink`/`--paper-line` #111111, `--paper-head` #fff), canvas wrap uses `var(--bg)`, hover is a dashed outline and focus a 3 px ink outline, no background tints. Print block keeps its own white/black values | code read only; browser contrast and 320/768/1280 checks UNVERIFIED | 2 | Fixed |
| F27 | 7 | S2-2 / Q5-1 | High | [SEC:limits] L784-786; [SEC:extract-page] L2307-2319; [SEC:show-text] L2366-2407 | Rechecked Step 6 fix (no edit): shared per-page (2 M) and per-doc (32 M) char counters charged before `text += ch`; `textCapped` sets `partial=true` | Antigravity (Gemini) Node PoCs: 5x32 KB Tj and 100x1 KB Tj cap at 2,097,152 chars (`partial=true`); 18p x 2 M doc caps at 33,554,432 chars (`partial=true` from p.17) | 2 | Fixed |
| F28 | 7 | S2-4 / Q5-2 | Med | [SEC:extract-page] L2306; [SEC:content-ops] L2484-2492 | Rechecked Step 6 fix (no edit): Form `Do` adds `formBytes.length` to `pageCopyBytes` (>64 MB throws `MSG.PAGE_BUDGET`) and calls `reserveDecoded` (>256 MB throws `MSG.DOC_BUDGET`) before `bytesToLatin1` | Antigravity (Gemini) Node PoCs: 70x1 MiB 1-page and nested Form `Do` throw `PAGE_BUDGET`; 5p x 60x1 MiB throws `DOC_BUDGET` | 2 | Fixed |
| F29 | 6 | Q5-1 / S2-2 / L3-2 | High | [SEC:limits] L784-786; [SEC:extract-page] L2306-2321; [SEC:show-text] L2370-2401 | Confirmed shared per-string/page/document text caps before append, page reset and partial-output warning; no source edit | Codex Node: original-pattern PDF 1,048,576 chars/partial=true; page 2,097,152; doc 33,554,432; original handler emits PARTIAL_PAGE | 1 | Fixed |
| F30 | 6 | Q5-2 / S2-4 / L3-4 | Med | [SEC:extract-page] L2306; [SEC:content-ops] L2490-2497 | Confirmed page copy accounting and document reservation before each Form string copy; no source edit | Codex generated PDF: 65x1 MiB stops PAGE_BUDGET; 5p x60x1 MiB stops DOC_BUDGET on p5 | 1 | Fixed |
| F31 | 6 | Q5-3 / R2 | Med | [SEC:form-fields] L2262-2281; [SEC:file-read] L3321-3322; limitations prose | Acceptance confirmed: values are omitted with count, explicit warning and print-to-PDF workaround; positioned widget extraction is a separate feature outside this text-layer converter fix | Codex original-handler adapter: 2 filled fields, NOT included warning, output Name: only; limitations prose matches | 1 | Accepted |
| F32 | 6 | Q5-4 | Med | HTML footer L398-399; [SEC:web-only] L3759-3763 | Confirmed View Audit Ledger repository link and data-web-only parent; no source edit | Codex source assertions + unchanged initWebOnly adapter: parent hidden for file:, retained for http:; actual browser UNVERIFIED (spawn EPERM) | 1 | Fixed |
| F33 | 6 | Q5-5 | Med | Zone 2 CSS L129, L167-190 | Confirmed permitted paper tokens, removal of decorative tints/literal colors, outline-only hover/focus; no source edit | Codex targeted CSS assertions; declared paper contrast 18.88:1 in either theme; actual rendering UNVERIFIED (spawn EPERM) | 1 | Fixed |
| F34 | 6 | Q5-1 / S2-2 / L3-2 | High | [SEC:limits] L784-786; [SEC:extract-page] L2306-2321; [SEC:show-text] L2370-2401 | Round 2 confirms shared text limits, page reset and partial=true before accepting more output; no source edit | Codex Node: 2,097,152-char page partial=true, next page 32 chars partial=false; seeded document boundary stops at 33,554,432 chars | 2 | Fixed |
| F35 | 6 | Q5-2 / S2-4 / L3-4 | Med | [SEC:extract-page] L2306; [SEC:content-ops] L2490-2497 | Round 2 confirms Form copy page and document reservations before bytesToLatin1; no source edit | Codex Node: 65x1 MiB cached Form throws PAGE_BUDGET; seeded document reservation throws DOC_BUDGET | 2 | Fixed |
| F36 | 6 | Q5-3 / R2 | Med | [SEC:form-fields] L2262-2281; [SEC:file-read] L3321-3322; limitations prose | Acceptance reaffirmed: filled widgets are counted and explicitly warned as omitted; documented print-to-PDF workaround remains; positioned widget extraction is a separate feature | Codex Node: 2 filled widgets; MSG.FORM_SKIPPED says NOT included; current limitations prose agrees | 2 | Accepted |
| F37 | 6 | Q5-4 | Med | HTML footer L398-399; [SEC:web-only] L3759-3763 | Round 2 closes saved-copy runtime gap for ledger link: correct repository URL and data-web-only parent remain | Codex source assertions; router batch-02-browser-qa.txt: file:// 0/4 web-only shown, 0 HTTP requests, 0 page errors, theme works; current dist hash ec7711a6124c | 2 | Fixed |
| F38 | 6 | Q5-5 | Med | Zone 2 CSS L129, L167-190; [SEC:theme] | Round 2 confirms no decorative preview tints, token-only screen colors, outline focus and paper contrast; closes theme/overflow runtime gap | Codex CSS/token assertions (theme text minimum 6.82:1, paper 18.88:1); router theme light-dark-back, skip focus and no overflow at 320/768/1280 in both themes | 2 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff Desktop (Claude)` (`2026-12-24`)
- **Action Taken:** `src/pdf-to-word.html` built; build report `reports/review/pdf-to-word-build.md`. Top-10 rank 1 pilot page brought to the v2 standard with design B "Signs" (4 zones, `[SEC:]` anchors, JSDoc, `MSG`); behaviour unchanged. Lead findings R1 (High) and R2 (Med, warning only) came later from `reports/review/top10-lead-review.md`; R1 fix is in `reports/review/pdf-to-word-fixes.md`. **High-risk (PDF parser).** **Backfilled from the build report on 2026-12-25; the builder step was not re-run.**
- **Fixes:** pre-ledger F1 (Step `pre` rows in the Fix Log); none in this step
- **Findings:** none in this step. Open from the pre-ledger review (`top10-lead-review.md`): R2 | Med | [SEC:extract-page] | filled form field values are not extracted (warning only, `MSG.FORM_SKIPPED`) | read widget values and place them by rectangle | Open (goes to Step 5)
- **Rubric Findings:** Build report states: 4 zones present, exact `P0` CSP line, `[SEC:]` anchors, JSDoc headers on functions, one `MSG` object. Not re-run by the router, so all rubric scores stay `UNVERIFIED` and the verdict stays `DRAFT` until the gate and reviewer steps run.
- **Handoff Notes for Next Step:** Step 2 SECURITY (P0, **high-risk PDF parser**): per doc 08 section 3 this page swaps the Step 2 / Step 5 models (Antigravity does blind security, Codex does QA). Focus on PDF header/xref/stream parsing limits, bounds checks, decompression guards, download name, `textContent` output. Open item from the earlier lead review: R2 (form field values are warned, not read).

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Blind security audit of `src/pdf-to-word.html` (all 3,776 lines and 58 `[SEC:]` anchors), `todo/batch-02/pdf-to-word.brief.md`, and `reports/review/pdf-to-word-build.md`, with read-only Node PoCs confirming DoS/OOM findings. Wrote `reports/review/pdf-to-word-security.md`.
- **Fixes:** none
- **Findings:**
  - S2-1 | High | [SEC:pdf-lexer] L1339, [SEC:content-ops] L2407 | Quadratic ReDoS in `/^[+-]?(\d+\.?\d*|\.\d+)$/` (60 KB digit-run+char takes 6.2 s; 8 MB `MAX_TOKEN_CHARS` freezes tab for hours, bypassing `MAX_OPS`/Cancel) | Replace with `/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/` and skip regex when `tok.length > 128` | Open
  - S2-2 | High | [SEC:parse-cmap] L1450-1531, [SEC:show-text] L2375-2388 | Uncapped CMap destination length (`hexToUtf16`, `bfchar`/`bfrange`) and uncapped `text += ch` in `showText` let a <10 KB PDF expand to >1 GB strings in <100 ticks (OOM bypassing stream/doc/op caps) | Cap CMap dest to <=32 UTF-16 units and total mapped chars per CMap; charge output chars and cap extracted text in `showText` | Open
  - S2-3 | High | [SEC:tables] L2722-2790 | Unbounded column growth in `tryTableAt` re-runs `placeInColumns` over all prior rows (`O(R^3)` CPU, `O(R^2)` cells; 600 rows = 1.4 s / 360k cells; ~2k rows hang and OOM DOM/DOCX) | Cap columns (e.g. `MAX_TABLE_COLS = 64`) and total cells per table; abort table match past cap | Open
  - S2-4 | Med | [SEC:content-ops] L2464, [SEC:pdf-lexer] L1166-1168 | Repeated Form XObject `Do` allocates `bytesToLatin1` without `reserveDecoded`/`MAX_PAGE_CONTENT`, and `skipWS` `%` comment loop charges 0 ticks (GBs allocated/scanned in <3% `MAX_OPS`) | Charge `reserveDecoded` / `MAX_PAGE_CONTENT` per `Do` call and tick `budget` per 4 KB inside `skipWS` comment loop | Open
  - S2-5 | Med | [SEC:xref] L1772-1773 | `parseObjectAt` scans `this.s.indexOf("endstream", p)` across up to 100 MB per object without charging `budget`; in `scanFallbackTrailer` (L1832) enables `O(N*size)` CPU DoS bypassing `MAX_OPS` | Charge `budget.tick(Math.ceil(scanned / 4096))` on `endstream` scan and record when none remains after `p` | Open
  - S2-6 | Low | [SEC:lines] L2595-2599, [SEC:content-ops] L2411, L2414 | `Math.min/max.apply` throws `RangeError` on lines with >100k items; `ops.length > 4096` trim runs only on operators; `gstack` (`q`) uncapped | Use loop for min/max; trim `ops` on push; cap `gstack.length` (e.g. 256) | Open
  - Carried open from pre-ledger review: R2 (form field values warned, not read; goes to Step 5).
- **Rubric Findings:** CSP/0-Net `PASS` (exact P0 CSP at L30; zero network/storage/eval/HTML sinks; `textContent` output + plain-text paste/drop guards; timestamp-only download names; pre-read file type/empty/100 MB checks; `Object.create(null)` dict hygiene; `DecompressionStream` 64 MB/256 MB caps). Security `FAIL` (3 High, 2 Med, 1 Low parser/layout DoS/OOM findings). Big 5, A11y/Theme, Size, Sync, Redesign `UNVERIFIED` (out of Step 2 scope).
- **Handoff Notes for Next Step:** Step 3 LEAD+FIX (Claude Sonnet): write `reports/review/pdf-to-word-lead.md` blind first, then merge `reports/review/pdf-to-word-security.md` and fix confirmed High/Med findings `S2-1`–`S2-5` (plus accept or fix Low `S2-6`). Pre-ledger `R2` remains open for Step 5.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Blind lead review of the parser blocks (limits, lexer, cmap, content-ops, tables, xref stream scan) before opening the security report. Wrote `reports/review/pdf-to-word-lead.md`. Design B and browser checks not run.
- **Fixes:** none in this entry
- **Findings:** L3-1 High (number regex ReDoS), L3-2 High (CMap dest / showText expansion), L3-3 High (table column growth), L3-4 Med (Do re-copy, comment loop uncharged), L3-5 Med (endstream scan uncharged), L3-6 Low (Math.apply, gstack, ops trim). Same six as S2-1..S2-6 after merge.
- **Rubric Findings:** Security `FAIL`. All other columns `UNVERIFIED` (no browser or shell run).
- **Handoff Notes for Next Step:** FIXER applies the fixes (Entry #4).

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Merged lead and security findings (identical set) and applied the smallest edits in the named blocks. Appended `reports/review/pdf-to-word-fixes.md`. New constants `MAX_SHOW_TEXT_CHARS`, `MAX_TABLE_COLS`, `MAX_TABLE_ROWS`, `MAX_GSTACK` in `[SEC:limits]`. No ids, hooks or messages changed.
- **Fixes:** F2-F7 (see Fix Log)
- **Findings:** R2 stays Open for Step 5.
- **Rubric Findings:** Nothing re-run: no shell was available, so `node --check` and regex timing are UNVERIFIED. All columns `UNVERIFIED`.
- **Handoff Notes for Next Step:** Step 4 gate must run the syntax check and tests; Step 5 QA (Codex) re-tests the six fixes with hostile PDFs and checks R2 and Design B. Note: `[SEC:tables]` caps leave very wide tables as paragraphs (behaviour change by design).

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Read the named brief/reports/gate and all affected parser/layout blocks. Compiled the unchanged inline script and ran targeted Node VM checks with generated PDFs and the original file handler using a minimal adapter. No full suite or build run. Both Chromium launch attempts failed with `spawn EPERM`; browser checks are UNVERIFIED. Wrote `reports/review/pdf-to-word-qa.md` (25 lines) and draft `reports/pdf-to-word.json`.
- **Fixes:** F8–F15 reverify prior claims without source edits. Confirmed R1, S2-1/L3-1, S2-3/L3-3, S2-5/L3-5, S2-6/L3-6 Fixed. Reopened S2-2/L3-2 as Q5-1, S2-4/L3-4 as Q5-2, and unresolved R2 as Q5-3. No Accepted rows or new acceptance.
- **Findings:**
  - Q5-1 | High | [SEC:show-text] L2366-2385 | CMap expansion lacks a shared output budget; complete 160,863 B PDF yields 4,194,432 chars for 8,533 ticks. Each string silently cuts at 1,048,608 chars with partial=false | Charge expanded output before allocation and explicitly report limit stops | Open (reopens S2-2/L3-2).
  - Q5-2 | Med | [SEC:content-ops] L2474-2486 | Cached Form copies still bypass MAX_PAGE_CONTENT/reserveDecoded: complete 1,049,552 B PDF copies 65 MiB on one page, decodedTotal=1,049,356 B, no error | Enforce shared page/document copy reservations before allocation; keep the confirmed Do/comment tick fixes | Open (reopens S2-4/L3-4).
  - Q5-3 | Med | [SEC:form-fields] L2255-2274; [SEC:extract-page] L2309 | Filled text and checked field count=2, but output contains only Name:. Warning and prose confirmed; value extraction remains incomplete | Extract values at widget rectangles or record justified scope acceptance | Open (R2).
  - Q5-4 | Med | HTML footer L404-413 (no SEC anchor) | Required ledger link absent from source and dist | Add audit/pdf-to-word/AUDIT.md link with saved-copy handling | Open.
  - Q5-5 | Med | Zone 2 CSS L129, L167-180, L189 | Tinted preview surfaces and literal colors violate tokens-only/no-tints Design B rule | Replace decorative tints/literals with permitted tokens; preserve stated white-paper/black-ink exception | Open.
- **Rubric Findings:** 1 CSP/0-Net UNVERIFIED (exact P0/static API checks pass; browser request log unavailable); 2 Security FAIL; 3 Big 5 UNVERIFIED (Node adapter passes empty/wrong-format/oversized/Unicode+markup/normal cases; no browser picker/output/download verification); 4 A11y/Theme UNVERIFIED (declared token contrast min 6.82:1; actual light/dark keyboard, computed contrast, overflow and file:// behavior blocked at 320/768/1280); 5 Size PASS (134,599 B raw / 39,595 B gzip); 6 Sync PASS (read-only minification reproduces existing dist; normalized hash matches tools.json); 7 Redesign FAIL (missing ledger link; preview tints). P0 fallback N/A.
- **Evidence/limits:** R1 four layout fixtures retain all words in TXT and DOCX XML; regex 8 MB token and 60 KB content token finish in 84 ms; table caps 500 rows/64 columns preserve remaining lines; 1 MiB comment=258 ticks; endstream present/missing=263/262 ticks; 150k-item line and 10k q/Q + 12k operands complete. Anti-slop detector UNVERIFIED: package absent and network/install forbidden; Design B findings are direct source checks. Gate log reports 49 tests and EXIT 0; historical evidence only, suite not rerun.
- **Counts:** 10 unique findings across this page: 5 Fixed, 0 Accepted, 5 Open; S2/L3 pairs and Q5 aliases are not double-counted. One in-batch fix round; pre-ledger R1 retained as pre. Final signoff PENDING.
- **Handoff Notes for Next Step:** Step 6 fixes Q5-1–Q5-5; Step 7 rechecks fixes and completes browser request logging, Big 5 rendered/download flows, light/dark keyboard/contrast/overflow at 320/768/1280, and saved file:// behavior in an environment where Chromium can launch. No source, scripts, other pages or other reports edited; no commit/push/deploy.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Step 7 Security recheck (round 1): read `reports/review/pdf-to-word-fixes.md` and rechecked only the six fixed security blocks in `src/pdf-to-word.html` (`[SEC:limits]`, `[SEC:pdf-lexer]`, `[SEC:cmap]`, `[SEC:xref]`, `[SEC:content-ops]`/`[SEC:show-text]`, `[SEC:lines]`, `[SEC:tables]`) via code read and read-only Node PoCs. Appended round 1 recheck section to `reports/review/pdf-to-word-security.md` (`FAIL 2`).
- **Fixes:** none (recheck only; Fix Log rows F16–F21 record current status for S2-1–S2-6)
- **Findings:**
  - Confirmed Fixed (4): `S2-1` (1 MB digit-run+char in 6.0 ms), `S2-3` (600 shifting-x rows in 20.3 ms; capped at 64 cols / 63 rows), `S2-5` (1 MiB `endstream` scan = 262 ticks), `S2-6` (150k-item line completes cleanly; `ops` trimmed each turn; `gstack` capped at 256).
  - Reopened / Open (2):
    - S2-2 (Q5-1) | High | [SEC:show-text] L2366-2392 | `hexToUtf16` caps CMap dest at 32 units, but `showText` still lacks a shared page/doc output budget and silently cuts at 1,048,576 chars (`partial=false`); 164 KB PDF expands to 5,242,880 chars for 10,529 ticks | Charge expanded output chars against a shared page/doc budget before allocation and fail explicitly with a budget error instead of silent truncation | Reopened
    - S2-4 (Q5-2) | Med | [SEC:content-ops] L2474-2477 | Comment 4 KB tick and `Do` tick (`ceil(len/256)`) confirmed, but repeated cached Form `Do` still bypasses `MAX_PAGE_CONTENT` and `reserveDecoded` (70x 1 MiB Form `Do` copies 70 MiB on 1 page with `decodedTotal=1,049,558 B`, 305,465 ticks) | Enforce cumulative `MAX_PAGE_CONTENT` and `doc.reserveDecoded` on every Form `Do` copy | Reopened
- **Rubric Findings:** Security `FAIL` (`FAIL 2`: S2-2/Q5-1 High and S2-4/Q5-2 Med remain open). All other rubric columns `UNVERIFIED` (not re-run in this scoped security recheck).
- **Handoff Notes for Next Step:** Step 6 FIXER must fix reopened security items `S2-2` (`Q5-1`) and `S2-4` (`Q5-2`) along with `Q5-3`–`Q5-5`, then return for Step 7 recheck round 2. No edits to `src/` or other pages; no commit or push.

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Fixed round 1 findings in `src/pdf-to-word.html` only; appended `reports/review/pdf-to-word-fixes.md`. Receipt `reports/pdf-to-word.json`: gate log says `RECEIPT CHECK ... OK`, so not touched. No build, no tests, no shell, no browser: all fixes verified by code read only.
- **Fixes:** F22 (Q5-1/S2-2), F23 (Q5-2/S2-4), F25 (Q5-4), F26 (Q5-5). New constants `MAX_PAGE_TEXT_CHARS`, `MAX_DOC_TEXT_CHARS`; new doc fields `pageCopyBytes`, `pageTextChars`, `docTextChars`, `textCapped`. No ids, hooks or messages changed. No `src/_shared` change needed.
- **Findings:** Q5-3 / R2 Accepted (F24): warning and count stay; widget value extraction is a feature, not a safe minimal fix.
- **Rubric Findings:** all columns `UNVERIFIED` (nothing run).
- **Handoff Notes for Next Step:** Step 7 round 2 re-runs the 160,863 B text-expansion PoC (expect partial=true, <= 2 M chars per page) and the repeated-Form PoC (expect PAGE_BUDGET stop at 64 MB), checks that `[SEC:limits]` anchor text lists the two new constants, and checks preview contrast in light/dark plus the saved-copy footer link hidden.

### Entry #8 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Step 7 Security recheck (round 2): read `reports/review/pdf-to-word-fixes.md` and rechecked only the two Step 6 fixed security blocks in `src/pdf-to-word.html` (`[SEC:limits]`, `[SEC:pdf-document]`, `[SEC:extract-page]`, `[SEC:show-text]`, `[SEC:content-ops]`) via code read, inline script syntax check (`vm.Script` PASS), and read-only Node PoCs. Appended round 2 recheck section to `reports/review/pdf-to-word-security.md` (`CLEAN`).
- **Fixes:** none (recheck only; Fix Log rows F27–F28 record `Fixed` status for S2-2/Q5-1 and S2-4/Q5-2; S2-1, S2-3, S2-5, S2-6 already confirmed Fixed in round 1)
- **Findings:** none open in security scope. Both reopened findings verified Fixed:
  - `S2-2` / `Q5-1`: `MAX_PAGE_TEXT_CHARS` (2 M) and `MAX_DOC_TEXT_CHARS` (32 M) enforced before `text += ch`; `textCapped` marks `partial=true` (surfaces `MSG.PARTIAL_PAGE`). PoCs: 5x32 KB Tj & 100x1 KB Tj cap at 2,097,152 chars with `partial=true`; 18-page x 2 M doc caps at 33,554,432 chars (`partial=true` starting on page 17).
  - `S2-4` / `Q5-2`: `pageCopyBytes` and `reserveDecoded` enforced before `bytesToLatin1` in `Do`. PoCs: 70x1 MiB single-page and nested Form `Do` throw `code=budget` (`MSG.PAGE_BUDGET`); 5 pages x 60x1 MiB throws `code=budget` (`MSG.DOC_BUDGET`).
- **Rubric Findings:** Security `PASS` (`CLEAN`: all 6 security findings S2-1..S2-6 / Q5-1, Q5-2 verified Fixed). All other rubric columns `UNVERIFIED` (out of scoped security recheck).
- **Handoff Notes for Next Step:** Security recheck is `CLEAN`. Remaining Step 7 QA recheck (Codex) covers `Q5-4`, `Q5-5`, dist rebuild/sync after Step 6 edits, and browser checks (CSP 0-net log, Big 5, light/dark contrast/keyboard/overflow at 320/768/1280, file://). No edits to `src/` or other pages; no commit or push.

### Entry #9 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** QA recheck round 1, as requested: read the fixes/current QA/ledger/receipt and tested only Q5-1–Q5-5 affected blocks. Compiled the inline script, ran generated-PDF Node VM checks for the new limits, exercised the original handler warning branches with a minimal adapter, and asserted footer/CSS source behavior. Appended the round 1 section to reports/review/pdf-to-word-qa.md ending CLEAN. No source, other pages, build or full suite edits/runs.
- **Fixes:** F29–F33 record the current status of each rechecked finding: Q5-1, Q5-2, Q5-4, Q5-5 Fixed; Q5-3/R2 Accepted. No new findings or source changes. This QA recheck uses round 1 per the request; previous ledger round numbers remain unchanged.
- **Evidence:** Q5-1 original-pattern PDF is capped at 1,048,576 chars with partial=true; page cap 2,097,152, next page reset confirmed; 17-page document cap 33,554,432 with page 17 partial; original handler emits PARTIAL_PAGE. Q5-2 cached Form 65x1 MiB stops with PAGE_BUDGET; 5p x60x1 MiB stops DOC_BUDGET on p5. Both guards reserve/check before string copying.
- **Acceptance:** Q5-3/R2 reason agreed: the text-layer converter explicitly warns that filled widget values are omitted and documents print-to-new-PDF as a workaround; positioned widget extraction is a separate feature. Adapter confirms 2 filled fields and NOT included warning; output Name: only; limitations prose matches.
- **Design evidence:** Q5-4 footer link targets the correct repository ledger; its parent has data-web-only; unchanged initWebOnly adapter hides the parent for file: and leaves it for http:. Q5-5 targeted screen CSS contains only white/#111111 paper token definitions, uses shared/paper tokens and outline-only hover/focus, and has no former decorative tints; declared paper contrast 18.88:1 in both themes. These are direct source/Node checks, not a rendered browser audit.
- **Rubric Findings:** CSP/0-Net UNVERIFIED; Security PASS for Q5-1/Q5-2 fixed blocks only; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED; Sync UNVERIFIED; Redesign UNVERIFIED (Q5-4/Q5-5 source defects closed; actual rendering not tested). Chromium retry returned spawn EPERM. Earlier Step 5 metrics and Step 7 security rows remain historical and unchanged.
- **Receipt/Snapshot:** Updated Step 6 to CLEAN (scoped QA round 1), retained Step 5 FAIL 5 as history and Step 7 Security round 2 CLEAN, copied every ledger Fix Log row into the receipt, refreshed QA/security signer verdicts, and kept Big 5/final signoff PENDING. Totals: 10 unique findings, 9 Fixed, 1 Accepted, 0 Open; fix_rounds=2 reflects the existing in-batch fix history, not the QA recheck label.
- **Handoff Notes for Next Step:** No open findings in this recheck scope. Post-fix build/gate and broader browser verification remain pending: request logging, Big 5 UI/download flows, light/dark keyboard/computed contrast/overflow at 320/768/1280 and actual saved file:// behavior. No commit or push.

### Entry #10 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** QA recheck round 2: read current fixes and router browser supplement; rechecked only Q5-1–Q5-5 affected blocks using current-source syntax/Node/CSS/footer assertions. Reviewed the 16 pdf-to-word PASS lines in reports/review/batch-02-browser-qa.txt and their gate-log copy. Browser runs were performed by the router against current dist over 127.0.0.1 and a saved file:// copy; they were not rerun by Codex.
- **Fixes:** F34–F38: Q5-1, Q5-2, Q5-4, Q5-5 Fixed; Q5-3/R2 Accepted. No new findings. Text page cap 2,097,152 with partial=true and page reset to 32 chars verified; seeded document boundary stops at 33,554,432. Repeated 65x1 MiB Form stops PAGE_BUDGET; seeded document reservation stops DOC_BUDGET before copy. Acceptance remains explicit omission warning/workaround and separate widget-extraction feature scope.
- **Runtime closure (router evidence):** requests outside=0/own-extra=0, page/console errors=0, storage ls=0/ss=0/cookie=0, theme light-dark-back, first Tab a.skip, no horizontal overflow at 320/768/1280 in light/dark. Saved file://: pageerrors=0, web-only shown=0/4, HTTP requests=0, theme works. Empty/wrong-type errors, hostile filename injectedImg=0/dialogs=0, normal acceptance and 6,102 B DOCX download support Big 5 PASS. Empty-file disabled-action state is not independently printed in the log; no extra measurement is claimed.
- **Artifact:** Current source reproduces existing dist exactly via read-only minifier; normalized stamp matches manifests/tools.json: `ec7711a6124c98c9d8411da3de2914291be10d72fcfcce3701d792c2082f8b71`. Size 135,554 B raw / 39,722 B gzip. Current gate log identifies ec7711a6124c and reports 49 passed (22.3s), GATE EXIT 0; supplement batch SUMMARY total=80 fail=0. No build() call, suite rerun or external requests by Codex.
- **Rubric Findings:** CSP/0-Net PASS (exact policy + router request/storage evidence); Security PASS (scoped guards rechecked; prior security CLEAN retained); Big 5 PASS (reviewed router input/run evidence); A11y/Theme PASS (recorded theme/skip/overflow plus declared text minimum 6.82:1, paper 18.88:1); Size PASS; Sync PASS; Redesign PASS (correct shell/hue, ledger link/web-only handling, two closed footer panels and token/outline changes with runtime evidence). No pixel-level contrast or broader keyboard audit is claimed.
- **Receipt/Snapshot:** Updated Step 6 round 2 CLEAN, current post-fix gate status, runtime closure and artifact hash/size; refreshed QA signer and Big 5 PASS; copied all Fix Log rows. Totals unchanged: 10 unique findings, 9 Fixed, 1 Accepted, 0 Open; fix_rounds=2; final_signoff PENDING.
- **Handoff Notes for Next Step:** Step 8 PR review, then owner-run Step 9 Final and Step 10 Close. Earlier UNVERIFIED/FAIL entries remain historical; current named runtime gaps are closed. No src or other pages edited; no commit or push.

### Entry #11 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (owner skip; GitHub Copilot) (`2026-12-26`)
- **Action Taken:** Pull request #2 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/2), head commit `b9f12ef9f2fd`; CI check `build-and-verify` passed. GitHub Copilot review was not run: GitHub Copilot code review is not available for this account; owner skipped the review; PR open, CI passed. Report: `reports/review/batch-02-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (owner skipped the Copilot review).
- **Rubric Findings:** No PR review by GitHub Copilot. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #12 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-26`)
- **Action Taken:** Read this ledger, `reports/pdf-to-word.json`, `batch-02-gate.txt`, `batch-02-pr.md`, `reports/token-log.tsv` and `todo/batch-02-STATUS.md`. No source read (no finding disputed); no source, dist or STATUS edits.
- **Checks:** Rubric rows 1-7 PASS from Codex (Pass #10), a model that did not fix the page; security CLEAN from Antigravity (Gemini) round 2. 10 findings: 9 Fixed, 1 Accepted (Q5-3 / R2: filled form values are warned about, not extracted; agreed by Codex twice). No High or Med finding is open. Gate log is the latest run: dist `ec7711a6124c` matches the snapshot, 49 tests, GATE EXIT 0, browser supplement 16/16 PASS, receipt check OK. Token log has the Step 2, 3, 5, 6 and 7 lines. Step 8 is `n/a` (owner skip, PR #2 open, CI passed).
- **Process notes:** This ledger's Step 8 entry names head commit `b9f12ef9f2fd`; `batch-02-pr.md` names `6728ba2…` (the later commit with the same message). This is a recording gap, not a blocker.
- **Fixes:** none. Receipt: `final_signoff` PASS, `signers.pr_reviewer` and `signers.final` added, `9_final` PASS.
- **PASS** — `pdf-to-word` signed off for batch-02.
- **Handoff Notes for Next Step:** Step 10 Close.

### Entry #13 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff Desktop` (`2026-12-29`)
- **Action Taken:** Rebuilt `src/pdf-to-word.html` for the wave rebuild (P0 profile, trust copy and features per the Wave plan). Build report: `reports/review/pdf-to-word-build.md`. Built with `scripts/build_and_stamp.py`; `--verify` exit 0.
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** all rows UNVERIFIED at build time; verified by the later steps.
- **Handoff Notes for Next Step:** Step 2 SECURITY review.

### Entry #14 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Freebuff Desktop subagent` (`2026-12-29`)
- **Action Taken:** Independent read-only security review of `src/pdf-to-word.html`, the shared includes, the exact CSP string and the model registry. Report: `reports/review/wave-rebuild-security.md`.
- **Fixes:** none.
- **Findings:** none on this page. No High or Med.
- **Rubric Findings:** CSP/0-Net PASS (exact P0 policy; no network, no storage, no HTML sinks); Security PASS; other rows UNVERIFIED (out of Step 2 scope). Verdict: CLEAN.
- **Handoff Notes for Next Step:** Step 3 LEAD review and FIX; merge Low items into the fix round.

### Entry #15 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Freebuff Desktop subagent` (`2026-12-29`)
- **Action Taken:** Independent lead review of claims vs code, trust copy, rules, manifest/index/category match and receipt match. Report: `reports/review/wave-rebuild-lead.md`.
- **Fixes:** none in this row.
- **Findings:** none on this page. Med W-L1 (fun fact contradicts the page) on the two P1 pages only.
- **Rubric Findings:** CSP/0-Net PASS; Security PASS; Size PASS (dist size, sha and receipt match); Sync PASS (manifest, index and category rows match); Big 5 and A11y/Theme UNVERIFIED (browser QA is Step 5). Verdict: CLEAN.
- **Handoff Notes for Next Step:** Step 3 FIXER applies the smallest edit per finding.

### Entry #16 — Step 5 — `TESTER` (`RE_VERIFY`) — `Freebuff Desktop subagent` (`2026-12-29`)
- **Action Taken:** Independent browser QA on the built dist over 127.0.0.1 in Chromium: generic batch 25 checks on this page (load, 0 errors, 0 extra requests, no storage, theme, 6 layouts 320/768/1280 light+dark, tiny controls, focus ring, Tab order, empty input, wrong type, hostile file name), page-specific happy path, extra batch. Full results: `reports/review/wave-rebuild-qa.md`. Full gate: 304 passed; GATE EXIT 0; hc-progress/gate-evidence/gate-2026-12-29-wave-rebuild.txt.
- **Fixes:** none in this row.
- **Findings:** none on this page.
- **Rubric Findings:** CSP/0-Net PASS; Security PASS; Big 5 PASS (main actions ran on the built dist); A11y/Theme PASS (theme, focus, keyboard, 320/768/1280); Size PASS; Sync PASS (stamp matches manifest); Redesign PASS (design B shell, footer panels, saved copy). Verdict: CLEAN.
- **Handoff Notes for Next Step:** Step 6 fix for the QA Low note where present, then Step 8 PR review.

### Entry #17 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (direct push to main) (`2026-12-29`)
- **Action Taken:** No pull request. The owner asked to deploy straight from `main` after the rebuild. Report: `reports/review/wave-rebuild-fixes.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a`.
- **Rubric Findings:** No PR review. Gate and QA results unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF.

### Entry #18 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Freebuff Desktop auditor` (`2026-12-29`)
- **Action Taken:** Read this ledger (snapshot, rubric rows, Fix Log, Entries), `reports/pdf-to-word.json`, `reports/review/pdf-to-word-build.md`, the three independent wave reports (`wave-rebuild-security.md`, `wave-rebuild-lead.md`, `wave-rebuild-qa.md`), `reports/review/wave-rebuild-fixes.md` and the gate log `hc-progress/gate-evidence/gate-2026-12-29-wave-rebuild.txt` (304 passed, GATE EXIT 0). No source read; no finding disputed.
- **Checks:** Step 2 security CLEAN (0 High, 0 Med); Step 3 lead CLEAN; Step 5 QA CLEAN; every fixed finding has a Fix Log row and a recheck in the gate or QA; accepted Low items carry their reason. No High or Med finding is open. Dist SHA-256 matches the snapshot. Step 8 is `n/a` (direct push to main, as the owner asked).
- **Fixes:** none. Receipt: `final_signoff` PASS, `signers.final` set, `9_final` PASS, `10_close` OK.
- **PASS** — `pdf-to-word` signed off for `wave-rebuild-2026-12-29`.
- **Handoff Notes for Next Step:** Step 10 Close (done).

- **Re-sign-off (T05c, Claude Sonnet 5.5, 2026-12-30):** receipt `reports/pdf-to-word.json` `sha256_dist` `1ccfbdc626cc` -> `fed55fd1630c`; reason: T23 build change only (receipt hash matched the T05 build; source unchanged); T23 build difference: whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change. Proof and evidence: `reports/review/fix-T05c.md`, fix-T23.md, fix-T06.md. No open High finding. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (T42, Freebuff (Buffy), 2026-12-31):** receipt `reports/pdf-to-word.json` `sha256_dist` `fed55fd1630c` -> `103c85cb57bc`; reason: T42 accessibility fix in `src/pdf-to-word.html`; proof: `reports/review/fix-T42.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/pdf-to-word.json` `sha256_dist` `103c85cb57bc` -> `0d2c4ee7c92e`; reason: master fix list changes in `src/pdf-to-word.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
