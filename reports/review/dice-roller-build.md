# dice-roller — build report (batch-16, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/dice-roller.html` — 1 file, 878 lines, 46,227 B raw / 13,979 B gzip.
- **Zones:** Y — Zone 1 receipt (L1-21), Zone 2 CSS (L28-138) + markup (L142-249), Zone 3 logic (L253-444), Zone 4 DOM controller (L446-872).
- **Functions:** 21 `function` declarations (plus 4 inline IIFEs and 2 event callbacks); every function has a JSDoc header.
- **`[SEC:]` anchors:** 29, all unique.
- **CSP:** P0 exact meta from `src/template-master.html` (`connect-src 'none'`). No external resource, no storage, no worker/wasm.
- **Shell:** Design B "Signs" from the template (band, workspace card, `.keep`, prose, footer with ledger link + 2 closed `<details>`), `body class="tool hue-text"`, light + dark themes.

## Risk tags (line numbers)

| Tag | Lines | Where |
|---|---|---|
| `[SECURITY]` | 331 | `[SEC:random-die]` die type bounds the rejection loop; one fixed Uint32 buffer |
| `[SECURITY]` | 487 | `[SEC:status]` message text set with textContent only |
| `[SECURITY]` | 503 | `[SEC:render-dice]` every die face is a DOM/SVG node with textContent; no HTML string sinks |
| `[SECURITY]` | 724 | `[SEC:fullscreen-toggle]` rejected full-screen request shows a message, state unchanged |
| `[LIMIT]` | 255 | `[SEC:constants]` 1-6 dice per roll; six die types d4/d6/d8/d10/d12/d20 |
| `[DECISION]` | 408 | `[SEC:layout]` one fit function replaces the live multi-breakpoint layout; dice still wrap at 320 px |
| `[DECISION]` | 450 | `[SEC:state]` memory only (P0, no storage); reload starts a fresh roll |
| `[DECISION]` | 725 | `[SEC:fullscreen-toggle]` no focus-overlay fallback; unsupported browsers show a message |
| `[DECISION]` | 753 | `[SEC:events-bind]` live tool has no copy/download of results; this page adds only Reset |
| `[DECISION]` | 784 | `[SEC:events-keys]` Escape is left to the browser to exit full screen; it never deletes dice values |
| `[ASSUME]` | 864 | `[SEC:init]` `window.crypto.getRandomValues` exists in modern browsers; missing shows `MSG.secureRandomMissing` |
| `[TODO-REVIEW]` | none | none open |

## `[SEC:]` anchor index

constants 254 · messages 288 · normalize-count 303 · normalize-sides 317 · random-die 330 · random-set 355 · compute-sum 377 · compute-message 392 · layout 407 · render-spec 428 · state 449 · dom-get 461 · dom-svg 471 · status 486 · render-dice 502 · layout-dice 547 · render-total 563 · toggle-total 582 · read-config 593 · cancel-roll 607 · reset-dice 630 · roll 648 · fullscreen-sync 707 · fullscreen-toggle 723 · events-bind 752 · events-keys 783 · theme 801 · web-only 850 · init 863

## Features vs live copy (`v1-site\DiceRoller`)

- **Kept:** 1-6 dice; d4/d6/d8/d10/d12/d20 with the live shapes and d6 pips; rejection-sampling `crypto.getRandomValues` rolls; Roll button and Space key; rolling animation then settled result (reduced-motion users get the result at once); Show total switch; full screen; status line for screen readers; Reset defaults (2 d6, total on).
- **Changed:** dice are built as DOM/SVG nodes with `textContent` (live used HTML strings); one `computeDieLayout` fit function sets die size and wrap (live had a multi-breakpoint layout + ResizeObserver); full screen is the browser API on `#stageWrap` only (live had a fixed-overlay fallback); added Reset and Exit-full-screen label sync; added a short prose section and die range table.
- **Dropped:** ads/Analytics/JSON-LD/site header, service worker and "installable" cache (P0 offline single file covers it), wake lock, shareable preset links, printable dice nets, roll history panel (all listed as TODO ideas in the live TODO.md, not in the live page).
- **Copy/export:** the live tool has no copy or download of the result; none added.

## Self-check (temp copy in OS temp, `file://`, Playwright Chromium)

- `node --check` on the extracted script: PASS. Static scan: 0 `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`/storage/network/worker/wasm.
- Headless smoke: 0 network requests, 0 console errors, 0 page errors.
- Initial load: 2 d6 dice, total = sum of faces. 6 d20: 6 dice in 1..20. Roll click: label "Rolling…" then "Roll dice"; status "Rolled 6 d20: … Total: n."; total = sum. Space key on page rolls. Show total off hides the readout and shows the hint; on shows it again. Reset returns to 2 d6, total on. Theme button flips light/dark.
- Saved copy from `file://`: `.keep` hidden, brand/category links lose href. 320 px viewport: 0 px sideways scroll; die size 115 px.
- Big 5 pure functions (global declarations): `normalizeCount(0,-3,7,'abc',NaN,'6')` → 1,1,6,2,2,6; `normalizeSides(0,7,'x',20,NaN)` → 6,6,6,20,6; `uniformDie(6, null)` and `rollValues(2, 6, {})` → `{ok:false,error}`; `rollValues(999, 20, crypto)` clamps to 6; `sumOf(null,[],[1,2,3])` → 0,0,6; `dieFaceSpec(6,99)` pips, `dieFaceSpec(7,1)` pips; 6000 d6 rolls mean 3.501, all 6 faces seen.
- Theme colors: light polygon fill #fff / stroke and number #111; dark fill #121212 / stroke and number #fff (computed styles).
- Not run: real full-screen change (headless), real smartboard/phone hardware, the gate (router runs it).
