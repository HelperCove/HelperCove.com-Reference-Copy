# T42 - Accessibility (WCAG 2.2 AA)

Date: 2026-12-30 (UTC 2026-12-31)
Branch: `fix/T42-accessibility` (uncommitted; no push; no `reports/*.json`, `manifests/`, `audit/`, status, or Download Copy edits)

## Summary

Reproduced and fixed the two remaining December 30 audit accessibility items (`pdf-to-word` button label and `puzzle-maker` heading order), fixed the T41 Defect 1 keyboard Tab trap on `mind-map-maker`, audited all Patch 1 accessibility items (fixing the one missed drop-zone `aria-label` in `zip-unzip` and updating `template-site.html`), fixed three additional static/runtime WCAG 2.2 AA findings uncovered across `src/*.html` (`roth-ira-calculator`, `water-intake-calculator`, `sign-pdf`), and added the CI static accessibility check `scripts/test_T42_accessibility.py`.

## What was broken (reproduced in Playwright Chromium and static analysis)

### 1. Known audit item — PDF to Word button label
- **File**: `src/pdf-to-word.html` (lines 313, 315)
- **Element**: `<button type="button" class="btn btn-ghost btn-small" id="prevPageBtn" aria-label="Previous page" disabled>&lsaquo; Prev</button>` (and sibling `#nextPageBtn` with `Next &rsaquo;`)
- **Rule / WCAG 2.2 AA criterion**: **2.5.3 Label in Name** (Level A) and **4.1.2 Name, Role, Value** (Level A). `#prevPageBtn` displayed the abbreviated visible label `‹ Prev` while `aria-label="Previous page"` replaced the accessible name with `"Previous page"`, so `"Prev"` did not appear as a whole word in the accessible name (voice-control commands like "Click Prev" fail to match). Both buttons also exposed decorative angle-quote punctuation (`&lsaquo;` / `&rsaquo;`) without `aria-hidden="true"`.

### 2. Known audit item — Puzzle Maker heading order
- **File**: `src/puzzle-maker.html` (`#panel-wordsearch` lines 165–221 + `wsSheet()` line 1194)
- **Element**: `<h3>Animal Word Search</h3>` and `<h4>Word search</h4>` / `<h4>Answer key</h4>` rendered into `#wsPreview` inside `#panel-wordsearch` directly after `<h1>Word Search & Crossword Maker</h1>` (line 154), with no `<h2>` in `#panel-wordsearch`.
- **Rule / WCAG 2.2 AA criterion**: **1.3.1 Info and Relationships** (Level A; axe-core `heading-order`). On initial load (Word Search tab active), visible headings skipped level 2 (`H1 -> H3 -> H4 -> H2`).

### 3. T41 Defect 1 — Mind Map Maker Tab keyboard trap
- **File**: `src/mind-map-maker.html` (`#viewport` line 219 + `setupKeyboard()` lines 2446–2450)
- **Element**: `<div id="viewport" class="viewport" tabindex="0">` with document `keydown` handler executing `if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); doAddChild(); }` whenever `#viewport` (or `document.body`) had focus.
- **Rule / WCAG 2.2 AA criterion**: **2.1.2 No Keyboard Trap** (Level A). Pressing `Tab` on `#viewport` trapped forward keyboard focus and prevented keyboard users from reaching the 31 form controls in `<main>`.

### 4. Patch 1 accessibility audit (status of each item on `HEAD`)
Most Patch 1 accessibility changes were already landed in commit `83a82d6` (`fix T06`):
- **Already present and verified intact**:
  - Site/category/status pages (`about`, `contact`, `privacy`, `sponsors`, `status`, `terms`, all 9 `*-tools` category pages) plus `scripts/generate_category_pages.py` and `scripts/generate_status_report.py`: `<div class="band" role="region" aria-label="Page heading">`.
  - Drop zones with `aria-label` removed: `src/movie-maker.html`, `src/trim-video.html`, `src/video-converter.html`, and `#zipDrop` in `src/zip-unzip.html`.
  - `src/split-pdf.html`: `<input type="file" id="pdfInput" class="sr" ... tabindex="-1" aria-label="Choose a PDF file">` moved outside `#dropZone`.
  - `src/logo-maker.html`: `.thumb.t-light .cap{color:#555555}`.
  - `src/base64-encoder-decoder.html`: `#file-input,.filerow,.filerow>*{max-width:100%;min-width:0}`.
- **Missed in T06 and fixed here**:
  - `src/zip-unzip.html` (line 207): second drop zone `<div class="drop-zone" id="createDrop" tabindex="0" role="button" aria-label="Add files to zip: drop files here or press Enter to choose files">` still carried an overriding `aria-label` that did not match its visible text (`Drop files here or choose files ...`), violating **WCAG 2.5.3 Label in Name**.
  - `src/template-site.html` (line 82): `<div class="band">` lacked `role="region" aria-label="Page heading"`.

### 5. Additional WCAG 2.2 AA defects caught by the full-repo T42 scan
- **`src/roth-ira-calculator.html` (line 261)**: `<h3>Roth IRA</h3>` and `<h3>Traditional IRA</h3>` inside `#resultPanel` skipped `<h2>` (`H1 -> H3`), violating **WCAG 1.3.1 Info and Relationships**.
- **`src/water-intake-calculator.html` (lines 186, 195, 206–208)**: `<h3 id="efsaTitle"></h3>` and `<h3 id="nasemTitle"></h3>` inside `#resultsCard` skipped `<h2>` (`H1 -> H3`, **WCAG 1.3.1**), and `#copyBtn`, `#downloadBtn`, `#resetBtn` had empty static `<button></button>` markup before JS initialized them (**WCAG 4.1.2 Name, Role, Value**).
- **`src/sign-pdf.html` (lines 379–380)**: `#propRotateLeft` (`Rotate −15°` with `aria-label="Rotate item 15 degrees left"`) and `#propRotateRight` (`Rotate +15°` with `aria-label="Rotate item 15 degrees right"`) failed **WCAG 2.5.3 Label in Name** because `"item"` interrupted the visible label inside `aria-label`.

## Changes per file

- **`src/pdf-to-word.html`**: Changed `#prevPageBtn` to `<span aria-hidden="true">&lsaquo;</span> Previous` (matching `aria-label="Previous page"`) and `#nextPageBtn` to `Next <span aria-hidden="true">&rsaquo;</span>` (matching `aria-label="Next page"`).
- **`src/puzzle-maker.html`**: Added `<h2 class="sr">Word search</h2>` at the start of `#panel-wordsearch` so both the Word Search and Crossword panels follow strict heading order without skipping levels.
- **`src/mind-map-maker.html`**: Removed `Tab` interception in `setupKeyboard()` (`[SEC:keyboard]`), bound add-child to `Insert` or `Shift+Enter` while keeping `Enter` for add-sibling/child-on-root, and updated the intro text, `#addChildBtn` title, `#viewport` `aria-label`, shortcut list/table, and JSDoc comments (`doAddChild`, `setupKeyboard`) in the same edit.
- **`src/zip-unzip.html`**: Removed the overriding `aria-label` on `#createDrop` (`role="button"`) so its visible text names the drop zone, matching `#zipDrop`.
- **`src/roth-ira-calculator.html`**: Added `<h2 class="sr">Comparison results</h2>` inside `#resultPanel` before the `<h3>` comparison cards.
- **`src/water-intake-calculator.html`**: Added `<h2 class="sr">Daily water intake results</h2>` inside `#resultsCard` before `#efsaTitle`/`#nasemTitle`, and populated static default labels (`Copy results`, `Download summary (.txt)`, `Reset`) on `#copyBtn`, `#downloadBtn`, and `#resetBtn`.
- **`src/sign-pdf.html`**: Replaced mismatched `aria-label` attributes on `#propRotateLeft` and `#propRotateRight` with direct visible labels `Rotate 15° left` and `Rotate 15° right`.
- **`src/template-site.html`**: Added `role="region" aria-label="Page heading"` to `.band` so future site pages match existing site/category pages.
- **`scripts/test_T42_accessibility.py`** (new): Static Python stdlib accessibility guard checking all `src/*.html` for: exactly one `<h1>`, no skipped heading levels, no duplicate `id`s, valid `label[for]` and `aria-labelledby` targets, accessible names on all active buttons/inputs/selects/textareas, WCAG 2.5.3 Label in Name on buttons/`role="button"`, and no visible interactive controls nested inside buttons.
- **`.github/workflows/audit-and-build.yml`**: Added `python -I scripts/test_T42_accessibility.py` to the `Script tests` step directly after `python -I scripts/test_T53_escape_guard.py`.

## Changed tool pages (need rebuild and re-sign)

7 tool pages in `src/` (listed in `manifests/tools.json`):
1. `pdf-to-word` (`src/pdf-to-word.html`)
2. `puzzle-maker` (`src/puzzle-maker.html`)
3. `mind-map-maker` (`src/mind-map-maker.html`)
4. `zip-unzip` (`src/zip-unzip.html`)
5. `roth-ira-calculator` (`src/roth-ira-calculator.html`)
6. `water-intake-calculator` (`src/water-intake-calculator.html`)
7. `sign-pdf` (`src/sign-pdf.html`)

(Non-tool source file also edited: `src/template-site.html`, which is a template and not built into `dist/` or `manifests/tools.json`.)

## Verification and real test output

### 1. Pre-fix detection proof (`test_T42_accessibility.py` against `HEAD`)
```text
HEAD src/pdf-to-word.html -> 1 issue(s): ["line 313: Label in Name mismatch on <button#prevPageBtn>: visible='‹ Prev' not in aria-label='Previous page'"]
HEAD src/roth-ira-calculator.html -> 1 issue(s): ['line 261: heading level skipped h1 -> h3']
HEAD src/water-intake-calculator.html -> 4 issue(s): ['line 186: heading level skipped h1 -> h3 (#efsaTitle)', 'line 206: unnamed button <button#copyBtn>', 'line 207: unnamed button <button#downloadBtn>', 'line 208: unnamed button <button#resetBtn>']
HEAD src/zip-unzip.html -> 1 issue(s): ["line 207: Label in Name mismatch on <div#createDrop>: visible='Drop files here or choose files Any file type · up to 2 GB total and 20,000 files · files stay on your device' not in aria-label='Add files to zip: drop files here or press Enter to choose files'"]
HEAD src/sign-pdf.html -> 2 issue(s): ["line 379: Label in Name mismatch on <button#propRotateLeft>: visible='Rotate −15°' not in aria-label='Rotate item 15 degrees left'", "line 380: Label in Name mismatch on <button#propRotateRight>: visible='Rotate +15°' not in aria-label='Rotate item 15 degrees right'"]
```

### 2. Static checks after fixes
```powershell
python -I scripts/test_T42_accessibility.py; python -I scripts/test_T53_escape_guard.py
```
Output:
```text
T42 accessibility: 157 pages checked, 0 failing
T53 escape guard: 157 pages checked, 0 failing
```

Synthetic negative self-test (10 defect classes):
```text
[CAUGHT] missing_h1: expected exactly 1 <h1>, found 0
[CAUGHT] two_h1: expected exactly 1 <h1>, found 2
[CAUGHT] heading_skip: line 1: heading level skipped h1 -> h3
[CAUGHT] dup_id: line 1: duplicate id #x (first defined at line 1)
[CAUGHT] bad_for: line 1: label[for="missing"] target id not found
[CAUGHT] bad_labelledby: line 1: <section aria-labelledby="nope"> target id not found
[CAUGHT] unnamed_btn: line 1: unnamed button <button>
[CAUGHT] unnamed_input: line 1: unnamed form control <input[type=text]#a>
[CAUGHT] label_in_name: line 1: Label in Name mismatch on <button>: visible='‹ Prev' not in aria-label='Previous page'
[CAUGHT] nested_interactive: line 1: interactive <input> (#f) nested inside button (#dz)
All 10 negative cases caught!
```

### 3. Temporary isolated build & `--verify` (in `%TEMP%\t42-verify`, repo `manifests/` and Download Copy untouched)
```text
build exit: 0
build output lines: 278, tail:
  [OK] water-intake-calculator P0 raw=34915B models=0B sha=b2fff6716346
  [OK] word-counter P0 raw=32595B models=0B sha=a83e9f2b9791
  [OK] word-to-pdf P0 raw=440925B models=0B sha=1afbfac452d3
  [OK] xml-formatter-validator P0 raw=46882B models=0B sha=ab3e988c177c
  [OK] yaml-json-toml-converter P0 raw=52953B models=0B sha=e6f81f4ff609
  [OK] zip-unzip P0 raw=105794B models=0B sha=67c545ebfb3c
verify exit: 0
verify output lines: 1, tail:
  [OK] verify: 154 pages, file list, hashes, sizes, models and licences match
```

### 4. Playwright Chromium verification against the built temp dist
Targeted 7-page accessibility & keyboard verification:
```text
pdf-to-word buttons: {"prevVis":"Previous","prevAria":"Previous page","nextVis":"Next","nextAria":"Next page"}
puzzle-maker WS headings: [
  'H1:Word Search & Crossword Maker',
  'H2:Word search',
  'H3:Animal Word Search',
  'H4:Word search',
  'H3:Animal Word Search',
  'H4:Answer key',
  'H2:How it works',
  'H2:Limits'
]
puzzle-maker CW headings: [
  'H1:Word Search & Crossword Maker',
  'H2:Grid rows',
  'H2:Clues',
  'H3:Animal Crossword',
  'H4:Puzzle',
  'H5:Across',
  'H5:Down',
  'H3:Animal Crossword',
  'H4:Answer key',
  'H2:How it works',
  'H2:Limits'
]
mind-map-maker after Tab from #viewport: {"tag":"INPUT","id":"nodeTextInput","inMain":true}
mind-map-maker nodeCount: {
  beforeNodes: 'Nodes: 1 / 500',
  afterTabNodes: 'Nodes: 1 / 500',
  afterShiftEnter: 'Nodes: 2 / 500',
  afterInsert: 'Nodes: 3 / 500'
}
zip-unzip drop zones: {"zipDropAria":null,"createDropAria":null}
roth-ira-calculator headings: [
  'H1:Roth vs. Traditional IRA ',
  'H2:Comparison results',
  'H3:Roth IRA',
  'H3:Traditional IRA',
  'H3:After-tax value by retire',
  'H2:How this Roth vs. Traditi',
  'H2:Equal out-of-pocket cost ',
  'H2:What the crossover tax ra',
  'H2:Assumptions and limits',
  'H2:Frequently asked question'
]
water-intake-calculator: {"headings":["H1:Water Intake Calculator","H2:Daily water intake results","H3:EFSA adequate total water inta","H3:US reference intake","H2:How to use the water intake ca","H3:Reference values used (liters ","H3:Sources","H3:Water intake FAQ"],"btns":["Copy results","Download summary (.txt)","Reset"]}
sign-pdf rotate buttons: [{"id":"propRotateLeft","text":"Rotate 15° left","aria":null},{"id":"propRotateRight","text":"Rotate 15° right","aria":null}]
ALL 7 CHANGED DIST PAGES VERIFIED PASS (0 pageerrors)
```

Full 154-page built-dist DOM accessibility sweep:
```text
Playwright built-dist DOM sweep: 154 pages checked, 0 failing
```

Playwright regression suites against temp dist:
```powershell
$env:DIST_REPO = Join-Path $env:TEMP 't42-verify\dist'; npx playwright test scripts/verify_content.spec.js
$env:DIST_REPO = Join-Path $env:TEMP 't42-verify\dist'; npx playwright test scripts/verify_T53_escape.spec.js
```
Output:
```text
21 passed (12.7s)
13 passed (9.9s)
```
