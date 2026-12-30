# fence-calculator — Step 1 build report (Freebuff subagent, batch-28)

- File: `src/fence-calculator.html` — 877 lines, 48,807 B raw, 14,551 B gzip.
- Zones: Y (Zone 2 CSS line 29, Zone 2 Markup 131, Zone 3 line 259, Zone 4 line 539; all START/END markers present). 4 zone markers total.
- Functions: 25 named functions, all with JSDoc headers; 2 small expression helpers (`$`, `followSystem`) and inline `forEach` callbacks.
- Anchors: 22 unique `// [SEC:name]` anchors. CSP: exact P0 meta from `src/template-master.html` (connect-src 'none'); title + meta description from the spec; body `class="tool hue-home"`.
- Spec: `C:/WEBSITES/_team/specs/build/fence-calculator.md` (no live copy). Ranks climb-200 #131 / next-tools #31.

## Tag table (line numbers)

| Line | Tag | Text |
|---|---|---|
| 263 | [LIMIT] | 12 digits max in one typed number |
| 264 | [DECISION] | plain text inputs; commas, spaces and exponents rejected |
| 265 | [LIMIT] | rails 1–4 per section; bags 0–10 per post; bounds in UNITS |
| 330 | [SECURITY] | typed text matched against a strict digit pattern before use |
| 455 | [DECISION] | cost row only when a price is entered; adds only entered parts |
| 602 | [SECURITY] | computed text reaches the DOM through textContent only |
| 669 | [DECISION] | unit switch clears optional prices, keeps rails and bags |

`[TODO-REVIEW]`: none. `[PERF]`: none needed (constant-size work, no loops over input).

## Built vs spec

- Units: Feet (default 100 ft / 6 ft / 8 ft) and Metres (30 m / 1.8 m / 2.4 m), chip buttons with `aria-pressed`. Switch resets length, height and spacing to that unit's defaults, clears prices, errors and result; rails and bags values stay.
- Inputs: fence length, height, post spacing, rails per section (1–4 whole), bags per post (0–10 whole), optional price per post and per rail. Ranges and hints follow the spec.
- Outputs: sections and posts as big numbers; rails, concrete bags, fence area (2 dp) and estimated cost rows; formula line; Copy summary; Reset; inline field errors with `aria-invalid`.
- Formula: `sections = Math.ceil(L / S - 1e-9)`, `posts = sections + 1`, `rails = sections × railsPerSection`, `bags = posts × bagsPerPost`, `area = L × H` rounded half-up to 2 dp; cost adds posts × price and/or rails × price (2 dp). L < S gives 1 section and 2 posts.
- Cost rounding uses `round2(v) = Math.round((v + 1e-9) * 100) / 100`; money text is `$` + `Intl.NumberFormat("en-US", 2 dp)`.

## Self-check done (what ran)

- Node harness on the extracted Zone 3 engine: all 10 spec test rows plus extra cases PASS (96/8 → 12 sections/13 posts; 50 ft → 7/8/300.00; 20 ft → 3/4/6/8; 6 ft with S=8 → 1/2; cost 14×$12 + 26×$6 = $324.00; only-post price $168.00; metric 30/1.8/2.4 → 13/14, 54.00 m², 28 bags; metric min/max and exact 12/3 → 4/5; 10,000 ft × 12 ft at 4 ft → 2,500/2,501; errors for L=0, S=3, S=14, S=3.7 m, rails 0, rails 2.5, bags 11, price −1, blank height, `abc`, `1e3`).
- Static checks: forbidden patterns absent (`innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `localStorage`, `sessionStorage`, `fetch(`, `XMLHttpRequest`, `Worker(`, `indexedDB`, `<link`, `@import`, `url(`); the only `http` strings are the CSP meta and the two GitHub links with `rel="noopener noreferrer"`; HTML tags balanced.
- Not run: browser rendering, Playwright gate, theme contrast measurement, screen-reader pass — the router runs the gate after Step 1.

## Decisions and notes for review

- [DECISION] Hue: the generated build prompt line said `hue-text`; the hub is `home-and-project` and the Home and health group uses `hue-home`, so the page uses `body class="tool hue-home"` and links `index.html#home`. Reviewer: change to `hue-text` if the router wants the prompt text instead.
- [DECISION] Title: spec SEO title plus ` - HelperCove`; meta description is the spec text.
- [DECISION] After the first Calculate, typing in any field recalculates live; the old result is kept while invalid input would hide it (shows "Fix the highlighted fields...").
- [DECISION] Reset returns rails and bags to 2 and clears prices; Escape resets.
- [ASSUME] Plain layout arithmetic (no roof/stepped sloped runs); corner and gate posts are excluded and the page says so.
- [IMPROVE] A future pass could add a small diagram of one bay; not in the spec, not built.
