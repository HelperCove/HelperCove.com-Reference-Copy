# Build report — water-intake-calculator (batch-10, Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-26)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/water-intake-calculator.html`, 1,044 lines, 53,669 B raw / 15,654 B gzip.
Zones: 4/4 present (Zone 1 receipt with `PENDING_STAMP`, Zone 2 CSS + markup, Zone 3 engine, Zone 4 controller).
CSP: P0 exact (`connect-src 'none'`); no network, no storage, no worker/wasm. Functions: 41 named, all with JSDoc headers. `[SEC:]` anchors: 21, all unique.
Shell: Design B "Signs", body class `tool hue-text`; band category "File & Text" links `index.html#text`; 2 closed footer `<details>`.

## Tag table

| Line | Tag | Text |
| :-: | :--- | :--- |
| 262 | [LIMIT] | No free-text or numeric input exists on this page (radio groups only); nothing to cap. |
| 263 | [DECISION] | No weight, age or activity inputs: the live tool shows EFSA/NASEM population references only. |
| 269 | [ASSUME] | NASEM beverages-only values are approximate (about 80% of total water), as in the live tool. |
| 760 | [DECISION] | Escape resets the tool (v2 keyboard convention); the live page had the Reset button only. |
| 883 | [DECISION] | Download summary (.txt) is added for v2 with a fixed file name; the live tool had Copy results only. |
| 890 | [SECURITY] | Blob download: text is built locally; the file name is a fixed constant, never user input. |

`[TODO-REVIEW]`: none.

## [SEC:] anchors (line)

constants 256, messages 276, format 329, parse-sex 413, parse-stage 426, compute 443, export-text 498, state 520, render-queue 563, render-empty 587, render-result 606, render 637, busy-ui 652, parse-options 669, events-form 718, events-keys 759, copy 820, export 882, theme 914, web-only 969, events-buttons 1015.

## Features kept / added / dropped (vs live `v1-site\WaterIntakeCalculator`)

Kept: Female/Male radio group with nothing preselected; life stage None (default)/Pregnant/Breastfeeding, Pregnant and Breastfeeding disabled for Male, stage reset to None with the note; EFSA adequate total water in L/day, mL/day, US cups/day and ≈ fl oz/day; NASEM/IOM total water and beverages-only, with the "general adult reference (not pregnancy-specific)" label during pregnancy and breastfeeding; plain-language summary, tip line, stage-note callout, Copy results, Reset, inline prompt and errors; same constants and rounding as the live engine (`round1`, `CUP_ML`, `FL_OZ_PER_L`, `EFSA_L`, `NASEM_TOTAL_L`, `NASEM_BEV_L`).
Added (v2): Design B "Signs" shell, `[SEC:]` anchors and JSDoc headers; Download summary (.txt, fixed name `helpercove-water-intake-calculator.txt`); Escape reset; theme toggle in memory only; `[data-web-only]` links hidden on `file://`; `Intl.NumberFormat` for all numbers; FAQ and the reference list inside the prose (no extra `<details>`; footer keeps the 2 closed panels).
Dropped: ads, tracking, shared site header/footer, JSON-LD, breadcrumb, related-tools links. No weight or exercise inputs were added.

## Self-check (temp copy in `hc-scratch/sbx-water`, outside the repo; repo gate not run)

- Static: CSP line exact x1; `PENDING_STAMP` x1; 4 zone markers; 21 unique anchors; 41 named functions all with JSDoc; every id used by the script exists; no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR; exactly 2 `<details>`, both closed; no `[TODO-REVIEW]`.
- `node --check` on the extracted script: pass.
- Engine tests in Node VM: female/male/pregnant/breastfeeding values, summary text, empty/unknown/bad inputs, male+pregnant error: 0 failures.
- Stub-DOM run (init text, prompt, render, callout, male reset + disabled options + note, copy, download, Escape reset, focus, microtask render): 0 failures.
- Headless Chromium (Playwright, `file://`): 1 request (the file itself), 0 console/page errors; default prompt, results, male reset, copy status "Results copied.", download `helpercove-water-intake-calculator.txt` content, Escape reset, keyboard radio, theme light→dark, no sideways scroll at 320/768/1280 px: 0 failures.
Not run: the repo gate (Playwright specs + stamp), contrast measurement, real clipboard permission on a web origin.

## Notes for reviewers

- [IMPROVE] `:has()` styles the checked and disabled pills; Chromium, Firefox and Safari 15.4+ support it; without it the pills stay usable with visible native radios.
- Rounding: cups and fl oz go through `round1` then `Intl.NumberFormat` with one fraction digit, the same results as the live `toFixed(1)`.
- [ASSUME] The live tool has no numeric input, so there is no size/range limit to name; the only limits are the two status durations (`COPY_STATUS_MS`, `DOWNLOAD_REVOKE_MS`).
