# HelperCove v2 — Multi-Model Grading & Audit Strategy

> **Purpose:** This document defines the official, replicable engineering and grading formula for **HelperCove.com v2** (`HelperCove/HelperCove.com`). It exists so our multi-AI team follows one consistent sequence—and so any visitor, security researcher, or sponsor can inspect the exact lineage of every tool without trusting marketing claims.

**Owner decisions (2026-12-25):**
- Size budget for grading is **10 MB raw / 3 MB gzipped** per `dist` page. The build script does not block a larger file; an over-budget page is a Medium finding and must be noted in the build report.
- Each tool's ledger lives at **`audit/<slug>/AUDIT.md`**. There is no single merged audit file.
- Tool code is flat in the repo: `src/<slug>.html` and `dist/<slug>.html` (not one folder per tool). The ledger is the only per-tool folder.
- CSP is not one string. Every page must match exactly one of the three profiles **P0**, **P1** or **P2** from `scripts/build_and_stamp.py`.
- The web page redesign is part of the audit: every tool page shell, the homepage and the templates must follow design B "Signs" (section 8, Criterion 7).
- Proof links: `.keep` keeps two links ("Download this tool" + "Inspect Annotated Source"). "View Audit Ledger" goes in the footer (`audit/<slug>/AUDIT.md` on GitHub).
- Downloads come from `https://helpercove.com/dist/<slug>.html`. The site deploys on Cloudflare Pages. For later: the Reference repo becomes public only when all 100 tools are done and a full site rebuild is deployed and checked; until then GitHub source and ledger links will 404 for visitors (accepted). License is MIT (`Copyright (c) 2026 David Roberts / HelperCove`). Public contact is `hello@helpercove.com`. AI twins are deferred until the 100 non-AI tools are live; model files go on GitHub Releases. See `docs/07-V2-MASTER-PLAN.md` section 4.

## 1. Core Principles

1. **Independence Over Self-Grading:** No model may issue the final `PASS` on code it drafted. A builder's self-check is logged strictly as `SELF_SMOKE` (catching syntax/missing-file issues before review), never as an independent audit.

2. **Per-Tool, Append-Only History:** We do **not** maintain one massive monolithic audit file. Every tool owns its own `audit/<slug>/AUDIT.md` ledger. Earlier rows and entries are never deleted or rewritten—new passes are always appended at the bottom.

3. **Automated CI Gate:** The GitHub Actions workflow `.github/workflows/audit-and-build.yml` runs the deterministic build and Playwright checks on every pull request. (No Copilot PR review is used; owner decision 2026-12-27.)

4. **Deterministic Gates Have Final Authority:** AI models find bugs and suggest fixes, but automated scripts (`build_and_stamp.py`, `generate_status_report.py`, and Playwright zero-network tests) hold the final pass/fail veto on CSP, SHA-256 checksums, and zero-network behavior.

5. **Honest Lineage Display:** Every pass is labeled honestly as `BLIND_AUDIT`, `DEPENDENT_REVIEW`, `RE_VERIFY`, or `PR_REVIEW`.

6. **Decoupled Transparency:** Full reports and `AUDIT.md` ledgers live on GitHub and the public `/status/` page—never bundled inside the downloadable `/dist/<slug>.html` file—keeping download pages clean.

## 2. Repository & Ledger Standard

Rulebooks live in the repo root. Tool code stays flat; each tool gets one ledger folder:

```text
HelperCove.com-Reference-Copy\
├── .github\
│   └── workflows\audit-and-build.yml  # CI: build, stamp and verify on every PR
├── docs\
│   └── AUDIT_STRATEGY.md         # ONE copy (this grading formula)
├── src\
│   ├── <slug>.html               # Annotated 4-Zone reference copy (all tools)
│   ├── template-master.html      # P0 page template (design B shell)
│   ├── template-ai.html          # P1 AI page template (design B shell)
│   ├── index.html                # Homepage (design B; built and stamped, not a tool)
│   └── _shared\*.js              # Shared engines, inlined at build
├── audit\
│   └── <slug>\
│       └── AUDIT.md              # Append-only 10-step ledger + Fix Log (section 5)
├── reports\review\
│   ├── <slug>-build.md           # Step 1 builder report (+ tag table)
│   ├── <slug>-security.md        # Step 2 security report (+ Step 7 recheck)
│   ├── <slug>-lead.md            # Step 3 lead blind review
│   ├── <slug>-fixes.md           # Step 3 and 6 fix list (one line per fix)
│   ├── <slug>-qa.md              # Step 5 QA report (+ Step 6 recheck)
│   ├── batch-NN-gate.txt         # Step 4 gate log
│   ├── batch-NN-summary.md       # Step 10 batch summary
│   └── top10-ranks1-10-summary.md
└── manifests\tools.json          # Sizes, SHA-256, CSP profile, status (build script output)

HelperCove.com-Download-Copy\      # dist only; never hand-edited
└── dist\<slug>.html               # Stripped, CSP-intact, SHA-256-stamped download copy
```

`dist/<slug>.html` is written only by `python -I scripts/build_and_stamp.py` and checked by `--verify`.

## 3. The 6-Stage Grading Pipeline (Strict Order)

Sequencing matters: anchoring bias and cumulative edits can hide bugs if reviewers run in the wrong order. Every tool moves through these six stages:

| Stage | Role Tag | Model / System | Review Mode | Mandate |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `BUILDER` + `SELF_SMOKE` | **Freebuff Desktop (Claude)** | `SELF_SMOKE` | Draft initial `src/<slug>.html` to the 4-Zone contract; run a fast smoke check for missing elements or syntax errors. |
| **2** | `REVIEWER` | **Claude Code** *(or Codex)* | `BLIND_AUDIT` | Read `src/<slug>.html` **before** reading prior prose. Flag CSP gaps, unsafe DOM sinks, logic bugs, and Big 5 edge-case risks. |
| **3** | `FIXER` | **Claude Code** *(or Codex)* | `DEPENDENT_REVIEW` | Apply the smallest safe edits to resolve confirmed Critical/High/Medium findings without rewriting unrelated code or breaking JSDoc. |
| **4** | `TESTER` / `TIE_BREAKER` | **Gemini** *(or alternate frontier model)* | `RE_VERIFY` | Independently verify that Stage 3 fixes closed Stage 2 findings without introducing regressions, CSP leaks, or theme/a11y violations. |
| **5** | `PR_REVIEWER` | **Night runner + GitHub Actions CI** | `PR_REVIEW` (recorded `n/a`) | Opens the PR and waits for the `build-and-verify` CI check. No PR review is used; Step 8 is recorded `n/a` (PR open, CI passed). |
| **6** | `DETERMINISTIC_GATE` | **Build Scripts + Playwright** | `AUTOMATED` | Enforce exact CSP (P0, P1 or P2), strip and stamp `src/` → `dist/`, report size, stamp SHA-256, confirm 0 external requests. |

*Note: On high-risk tools (file parsers, encoders, financial/tax math), rotate which frontier model performs Stage 4 so the same model doesn't always grade the same fixer.*

**Ten batch steps (2026-12-25).** Five-page batches run in ten steps per page, in this order: 1 build → 2 blind security → 3 lead blind review + fix → 4 deterministic gate → 5 QA → 6 fix + QA recheck → 7 security recheck → 8 PR review → 9 final sign-off (Opus) → 10 close. Steps 0 (plan) and 10 (summary, token log) are batch-level. The ledger records the `Step` number on every row and every fix in a Fix Log (section 5). Roles, modes, models and harnesses: `docs/08-BATCH-5-PROCESS.md` sections 3 and 3.1. Role/mode pairs used in the ledger: `BUILDER`/`SELF_SMOKE` (1), `SECURITY`/`BLIND_AUDIT` (2), `REVIEWER`/`BLIND_AUDIT` (3), `FIXER`/`DEPENDENT_REVIEW` (3, 6), `DETERMINISTIC_GATE`/`AUTOMATED` (4), `TESTER`/`RE_VERIFY` (5, 6 recheck), `SECURITY`/`RE_VERIFY` (7), `PR_REVIEWER`/`PR_REVIEW` (8, PR + CI check, recorded `n/a`, no PR review), `FINAL_SIGNOFF`/`SIGN_OFF` (9).

## 4. The 7-Point Grading Rubric

Every model scores the page on these seven criteria using only four honest values: **`PASS`**, **`FAIL`**, **`UNVERIFIED`**, or **`N/A`**. *(Never mark `PASS` without direct inspection or command execution.)*

| # | Criterion | Standard Required for `PASS` |
| :-: | :--- | :--- |
| **1** | **CSP & Zero-Network** | Exact CSP `<meta>` tag equal to profile P0, P1 or P2 in `<head>`. P0/P2: `connect-src 'none'` and zero requests. P1: `connect-src 'self'` only, with `hc-models` and `hc-fallback` metas, and only listed model files are fetched. No CDNs, fonts, ads, trackers, or in-app update pings. |
| **2** | **Security & DOM Hygiene** | Uses `textContent` / safe DOM APIs (no unsafe `innerHTML`, `outerHTML`, `document.write`, `eval`, or `new Function`). Inputs sanitized against XSS, ReDoS, prototype pollution, and zip-slip. |
| **3** | **Correctness & Big 5** | Accurate core output plus graceful handling of all **Big 5 bad inputs**: (1) empty/whitespace, (2) massive payload, (3) negative/zero/extreme numbers (no `NaN`/`Infinity`), (4) Unicode/emoji/`<script>` strings, (5) malformed/wrong file type. |
| **4** | **A11y & Theme Rules** | Full keyboard navigation (`Tab`, `Enter`, `Escape`), proper ARIA labels and live status, skip link target with `tabindex="-1"`, collapsed **Verify Privacy** (`F12 -> Network -> 0 requests`) footer. High-contrast colors only (no purple, no subtle same-hue shading, no light text on light boxes in dark mode). |
| **5** | **Size Budget** | `dist/<slug>.html` is `<= 10 MB` raw (`10,485,760 B`) and `<= 3 MB` gzipped (`3,145,728 B`). The build script does not block larger files; a page over budget is Medium and must be noted in `reports/review/<slug>-build.md`. |
| **6** | **Dual-Track Sync** | `src/<slug>.html` (annotated 4-Zone source with `SHA-256: PENDING_STAMP`) and `dist/<slug>.html` (clean download copy stamped with live SHA-256) match the latest revision. |
| **7** | **Redesign (Design B "Signs")** | Page shell and category colour follow section 8: header (brand, "All tools" nav, `#themeBtn`), category band (category link, H1, one sentence), workspace, "Keep a copy" box ("Download this tool" + "Inspect Annotated Source"), prose guide/FAQ, footer with two closed `<details>` (Verify privacy, Support HelperCove). Shared CSS variables only, system fonts only, no purple, gradients, shadows or tints, light and dark both readable, 320/768/1280 px with no sideways scroll, works from `file://`. A page still on the old look is `FAIL` until `signs-1` runs. |

## 5. Official Per-Tool `AUDIT.md` Template

Copy this file into `audit/<slug>/AUDIT.md` when initializing any tool:

```markdown
# AUDIT REPORT — <Tool Name> (`<tool-slug>`)

## Current Snapshot (Update After Each Pass)
- **Status:** `DRAFT` | `IN_REVIEW` | `NEEDS_FIX` | `PASSING`
- **Version:** `v2.0.0`
- **Batch:** `batch-NN` (`todo/batch-NN.md`, `todo/batch-NN-STATUS.md`)
- **Current Lineage:** Built by `<Model>` → Reviewed by `<Model>` → Fixed by `<Model>` → Re-tested by `<Model>` → PR + CI: `n/a` (CI passed) → Final Sign-off by `<Model>`
- **Steps:** `1 Build <..> · 2 Security <..> · 3 Lead+Fix <..> · 4 Gate <..> · 5 QA <..> · 6 Fix <..> · 7 Recheck <..> · 8 PR <..> · 9 Final <..> · 10 Close <..>`
- **Dist Size:** `<raw KB>` raw / `<gzip KB>` gzipped *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`):** `PASS` | `FAIL` | `UNVERIFIED`
- **Redesign (Design B "Signs"):** `PASS` | `FAIL` | `UNVERIFIED`
- **SHA-256 (`dist/`):** `PENDING_STAMP`
- **Last Updated:** `YYYY-MM-DD`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | YYYY-MM-DD | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |
| 2 | 2 | | SECURITY | BLIND_AUDIT | Codex (gpt-6.1-sol) | | | | | | | | | Entry #2 |
| 3 | 3 | | REVIEWER | BLIND_AUDIT | Claude Sonnet | | | | | | | | | Entry #3 |
| 3 | 4 | | FIXER | DEPENDENT_REVIEW | Claude Sonnet | | | | | | | | | Entry #4 |
| 4 | 5 | | DETERMINISTIC_GATE | AUTOMATED | scripts + Playwright | | | | | | | | | Entry #5 |
| 5 | 6 | | TESTER | RE_VERIFY | Antigravity (Gemini) | | | | | | | | | Entry #6 |
| 6 | 7 | | FIXER | DEPENDENT_REVIEW | Claude Sonnet | | | | | | | | | Entry #7 |
| 6 | 8 | | TESTER | RE_VERIFY | Antigravity (recheck) | | | | | | | | | Entry #8 |
| 7 | 9 | | SECURITY | RE_VERIFY | Codex (recheck) | | | | | | | | | Entry #9 |
| 8 | 10 | | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | | | | | | | | | Entry #10 |
| 9 | 11 | | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | | | | | | | | | Entry #11 |

Steps 6 and 7 rows exist only when there is something to fix or recheck; the pass number continues from the row above. A high-risk page swaps the models of Steps 5 and 2 (`docs/08-BATCH-5-PROCESS.md` section 3). Step 0 (batch plan) and Step 10 (close) are batch-level: recorded in `todo/batch-NN.md` and `reports/review/batch-NN-summary.md`. At Step 10 the router sets `10 Close OK` in each ledger's Steps line (in-place line, allowed by the integrity rule) and `steps.10_close` in each receipt. Below the table write one line: `Next row: Step 2 \`SECURITY\` / \`BLIND_AUDIT\` (Codex). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final \`PASS\`.`

Verdict values: `CLEAN` (no finding in this pass), `DRAFT`, `FAIL n`, `FIXED n`, `N/A`. Only the Step 9 row may write the final `PASS`. The `Steps` line in the snapshot uses `OK`, `pending`, `n/a`, `FAIL n` or `CLEAN`, never `PASS` before Step 9.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| F1 | 3 | S2-1 | High | [SEC:...] L412 | <block + one-line change> | recheck Entry #N | 1 | Fixed |

Finding ID = `S<step>-<n>` (security), `L<step>-<n>` (lead), `Q<step>-<n>` (QA). Status = `Fixed`, `Accepted` (reason in Change made) or `Reopened`. Verified by = the finder's recheck row, the gate log, or the next step's entry. Finding lines in step entries and existing Fix Log rows are never edited after they are written; a recheck appends a new row with the same Finding ID (Status `Fixed` or `Reopened`, Verified by = the recheck entry) and the last row for an ID is its current status. A fix from an earlier review before the ledger existed gets Step `pre` and the original finding ID (`R1`-`R7` from `reports/review/top10-lead-review.md`). Below the table write `No fixes or accepted findings yet.` until the first row is appended. Round is the fix round number, or `pre` for a pre-batch row. A Low finding gets a Fix Log row too: `Accepted` with the reason, or `Fixed` if the change is trivial.

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `<Model Name>` (`YYYY-MM-DD`)
- **Action Taken:** Files created/modified.
- **Fixes:** none | F1, F2
- **Findings:** one line per finding (doc 04 format)
- **Rubric Findings:** Exact line numbers, function names, or edge cases checked.
- **Handoff Notes for Next Step:** Specific risks or open items to inspect next.
```

## 6. Universal Copy-Paste Handoff Prompt

Send this exact prompt to any model in the pipeline—only changing the 4 bracketed fields:

```markdown
You are acting as **<ROLE>** (`BUILDER` | `SECURITY` | `REVIEWER` | `FIXER` | `DETERMINISTIC_GATE` | `TESTER` | `PR_REVIEWER` | `FINAL_SIGNOFF`) in mode **<MODE>** (`SELF_SMOKE` | `BLIND_AUDIT` | `DEPENDENT_REVIEW` | `AUTOMATED` | `RE_VERIFY` | `PR_REVIEW` | `SIGN_OFF`) using model **<MODEL_NAME>** on:
`<tool-slug>` (ledger: `audit/<tool-slug>/AUDIT.md`)

### Rules
1. Work strictly on this tool's files (`src/<tool-slug>.html`, `audit/<tool-slug>/AUDIT.md`, `reports/review/<tool-slug>-build.md`)—do not edit unrelated tools or create repo-wide monoliths. Never hand-edit `dist/`.
2. Never delete or rewrite prior rows or entries in `AUDIT.md`. Append your new row (with `Step`), one Fix Log row per fix or accepted finding, and your `### Entry #<N>` block, then update `## Current Snapshot` (including `Current Lineage` and `Steps`).
3. Grade honestly using the 7-Point Rubric (`PASS` | `FAIL` | `UNVERIFIED` | `N/A`). Do not invent hashes, byte sizes, or test passes you did not run.
4. Enforce HelperCove v2 invariants: 4-Zone contract, exact CSP P0/P1/P2 (`connect-src 'none'` for P0 and P2), no `innerHTML`/`eval`, design B "Signs" page shell (section 8), high-contrast theme (no purple, no gradients, shadows or tints, no light text on light boxes in dark mode), keyboard nav (`Tab`/`Enter`/`Escape`), and size within 10 MB raw / 3 MB gzipped for `dist/` (note over-budget size in the build report).
5. If `MODE` is `BLIND_AUDIT`, inspect `src/<tool-slug>.html` **before** reading prior review prose in `AUDIT.md`.

### Required Output
1. Apply bounded edits **only** if your role is `BUILDER`, `FIXER`, or `OPTIMIZER`.
2. Append your row (with the `Step` number) to the **Grading Rubric Ledger** table in `AUDIT.md`.
3. Append your ``### Entry #<N> — Step <S> — `<ROLE>` (`<MODE>`) — `<Model>` (`date`)`` block (Action Taken, Fixes, Findings with line/function refs, Handoff Notes).
4. Append one **Fix Log** row for each finding you changed or accepted (Fix #, Step, Finding ID, Severity, Where, Change made, Verified by, Round, Status). Never edit a finding line written by an earlier step.
5. Update `## Current Snapshot` in `AUDIT.md` (including the `Batch` and `Steps` lines) and return a 3-line summary for the owner.
```

## 7. How This Appears Publicly on HelperCove.com

On every tool page and on the `/status/` Transparency Ledger, display the compact public receipt pulled directly from `audit/<slug>/AUDIT.md` + `manifests/tools.json`:

* **Lineage Badge:** *"Built by Freebuff Desktop (Claude) → Audited by Claude Sonnet → Fixed by Claude Sonnet → Re-tested by Gemini (Antigravity) → Final Sign-off by Claude Opus"*
* **Download Button:** Links to `https://helpercove.com/dist/<slug>.html` (copied from the Download Copy at deploy) with file size and SHA-256 checksum. Not a raw GitHub link.
* **Proof Links:** Two in the `.keep` box: **Download this tool** and **Inspect Annotated Source** (`https://github.com/HelperCove/HelperCove.com-Reference-Copy/blob/main/src/<slug>.html`). **View Audit Ledger** (`https://github.com/HelperCove/HelperCove.com-Reference-Copy/blob/main/audit/<slug>/AUDIT.md`) goes in the footer.

## 8. Web Page Redesign in the Audit (Design B "Signs")

Chosen by the owner on 2026-12-24. The redesign is graded with the code, in the same ledger pass. A tool is not `PASSING` with a `FAIL` or `UNVERIFIED` Redesign score.

### 8.1 What is in scope
- Every tool page shell in `src/<slug>.html` (the look, not the tool logic).
- The templates: `src/template-master.html` (P0) and `src/template-ai.html` (P1).
- The homepage `src/index.html` (P0, built and stamped, not listed as a tool).
- The `/status/` transparency page from `scripts/generate_status_report.py` (no ads, links to ledger and source).

### 8.2 Source of truth
- Look and tokens: `_team/v2-docs/design/b-home.html`, `b-tool.html`, `design/README.md`.
- Shared CSS, page structure, category classes, Zone 4 additions and test hooks: `todo/signs-1.md`.
- Mockup files are examples only. Do not copy their extra CSP tokens, demo script, storage use or "Compare designs" link.

### 8.3 Required on every tool page
| Check | Pass standard |
|---|---|
| Category colour | `<body class="tool hue-xxx">`; one of 7 categories (pdf, img, av, text, money, work, home). Page CSS uses `var(--hue)` / `var(--on-hue)` only, never a hex value. |
| Structure and order | Skip link to `#main`; header (brand, "All tools" nav, `#themeBtn`); category band (category link, H1, one honest sentence); workspace box(es); `.keep` box ("Download this tool" + "Inspect Annotated Source"); prose guide/FAQ; footer with a "View Audit Ledger" link and two closed `<details>` (Verify privacy, Support HelperCove). Head and footer stay outside `<main>`. |
| Colours and type | Design B tokens only (light and dark). Flat surfaces with 2-3 px borders. No purple, gradients, shadows or tints. System fonts only, no web fonts. Dark mode: every light box has black text. Contrast at least 4.5:1, including band, pills, buttons, status, error and warning text. |
| Sizes | 320, 768 and 1280 px: no sideways page scroll, no off-screen controls, no clipped tables. |
| Theme | `#themeBtn` follows the system theme, flips `data-theme` on `<html>`, label names the theme you would switch to. Memory only (no storage). |
| Saved copy | From `file://`: every `[data-web-only]` element is hidden, brand and category links lose `href`, and the tool still runs. |
| No leaks | No network requests, no ads, no storage, no tracking; CSP line unchanged; all existing ids, `data-*` hooks, shortcuts, messages and limits kept. |
| AI pages | Keep "local AI" next to the H1. `.keep` offers the no-AI twin instead of the AI file. The P0 "0 requests" claim must not appear. |

### 8.4 Homepage checks (`src/index.html`)
- Layout as `design/b-home.html`: H1 "What do you need to do?", search box (`#q`), count (`#count`, `role="status"`), category sign pills (`.signs`), groups (`section.group.hue-xxx`), empty state (`#empty`), two closed footer panels.
- Lists only tools whose page exists in `src/`. No dead links, no "100 tools" claim, never lists `dryrun-*` or `template-*`.
- Search filters on typing, hides empty groups and the sign pills while searching, Escape clears, `/` focuses the box. Without JavaScript all listed tools are still visible.
- `textContent` only; zero requests; P0 CSP.

### 8.5 Severity for redesign findings
- **High:** unreadable text or contrast below 4.5:1 in either theme, sideways scroll at 320 px, broken theme button, a saved copy no longer runs, a network request or storage use added by the redesign.
- **Medium:** old look on a page (signs-1 not applied), wrong or hard-coded category colour, missing shell elements (band, `.keep`, closed footer panels, skip link), purple, gradients, shadows, tints or web fonts, mockup leftovers.
- **Low:** spacing, wording or polish.

### 8.6 Transition context (for reviewers)
- v2 keeps the live 100 tools as the feature base and makes each one local, private and free. No accounts, no trackers, no third-party requests, no ads anywhere.
- Rollout is page by page: a live page keeps its current ads until its v2 page replaces it. v2 pages ship with none, so the privacy page must keep describing ads until the last one is gone.
- Website PRs go to `HelperCove.com-Reference-Copy`; clean `dist` files go to `HelperCove.com-Download-Copy` by script only. Never edit or deploy from `C:\WEBSITES`.
- The Reference repo is private for now. It becomes public only when all 100 tools are done and a full site rebuild is deployed and checked (for later; scrub first). Until then source and ledger links will 404 for visitors; accepted. Downloads come from `https://helpercove.com/dist/<slug>.html` on Cloudflare Pages. Old `/<category>/<slug>/` URLs get 301 redirects in `_redirects`; tools outside the top 100 move to the `legacy-archive` branch. See `docs/07-V2-MASTER-PLAN.md` section 4.
- AI tools need their model files from the site; a single saved file cannot load a model (`.keep` offers the no-AI twin).
- Remaining site work is tracked in `docs/07-V2-MASTER-PLAN.md` (phases, gates, owner decisions), `todo/signs-1.md`, and `_team/v2-docs/08` to `10` (tool and live-site lists).
- Public utility layer from the transition spec: zero ads, `/status/` transparency ledger, About and funding page, static version note in `.keep`, collapsed Verify privacy and Support panels, `LICENSE`, and repo root rules. Downloads and proof links must work for a stranger (see `docs/07-V2-MASTER-PLAN.md` sections 3 and 4).
