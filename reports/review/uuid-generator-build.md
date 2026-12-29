# uuid-generator — Step 1 build report (batch-16, Freebuff, 2026-12-27)

- File: `src/uuid-generator.html` — 827 lines, 42,743 B raw / 13,095 B gzip (Python `gzip` level 9 on the src text; dist size comes from the gate).
- Zones: yes. Zone 1 receipt (L1-17); Zone 2 CSS (L28-127) and Markup (L131-249); Zone 3 Pure Logic Engine (L252-489); Zone 4 DOM Controller (L491-824).
- Functions: 26 named functions (13 Zone 3, 13 Zone 4, including the init helpers). One `MSG` object holds all text; limits are named constants (`MAX_COUNT`, `MAX_TS`, `VERSIONS`, `DEFAULT_COUNT`, `UUID_BYTES`, `DOWNLOAD_NAME`).
- Anchors: 30 `[SEC:]` anchors, all unique.
- Live copy: `v1-site\UuidGenerator` (`assets/uuid.js`, `assets/app.js`); engine ported to plain JS, logic unchanged.

## Anchor table (line numbers)

| Anchor | Line | Anchor | Line |
| :--- | ---: | :--- | ---: |
| [SEC:constants] | 253 | [SEC:messages] | 262 |
| [SEC:random] | 296 | [SEC:format-hex] | 314 |
| [SEC:format-bytes] | 331 | [SEC:format-uuid] | 345 |
| [SEC:compute-v4] | 364 | [SEC:compute-v7] | 380 |
| [SEC:compute-sample] | 403 | [SEC:compute-generate] | 414 |
| [SEC:describe-summary] | 450 | [SEC:describe-result] | 463 |
| [SEC:text-output] | 477 | [SEC:state] | 492 |
| [SEC:dom-get] | 499 | [SEC:dom-node] | 509 |
| [SEC:dom-clear] | 526 | [SEC:dom-status] | 538 |
| [SEC:parse-input] | 553 | [SEC:render-errors] | 572 |
| [SEC:render-list] | 594 | [SEC:copy-text] | 619 |
| [SEC:copy-fallback] | 639 | [SEC:download] | 667 |
| [SEC:render-compute] | 690 | [SEC:render-sample] | 728 |
| [SEC:events] | 745 | [SEC:theme-apply] | 771 |
| [SEC:theme-init] | 785 | [SEC:web-only] | 807 |

## Risk and review tags

| Tag | Line | Note |
| :--- | ---: | :--- |
| [LIMIT] | 254 | one run makes at most MAX_COUNT = 500 identifiers; list draw is bounded by it |
| [SECURITY] | 554 | count read with `Number()` + finite/integer checks; version checked against VERSIONS |
| [SECURITY] | 595 | UUID values go in `textContent` and `aria-label` text only; no markup built from strings |
| [SECURITY] | 620 | clipboard fallback uses `execCommand` on a hidden textarea, removed after use |
| [SECURITY] | 668 | Blob URL is local, revoked right after the click; file name is a fixed constant |
| [DECISION] | 762 | Escape blurs the field and clears the status line; it never deletes generated IDs |

[ASSUME]: none. [TODO-REVIEW]: none. [PERF]: none (bounded by MAX_COUNT).

## Features vs the live tool

- Kept: UUID v4 and v7 (RFC 9562), count 1-500, format options (uppercase, hyphens, braces), Generate and Reset to sample, result card with version/count/format stats, per-row Copy, Copy all, Download `uuids.txt`, live status line, `crypto.getRandomValues` with a clear error when missing, same messages and limits.
- Added: `aria-label` on each row Copy button, Escape behaviour, Results hidden on invalid input, visible error box (`role="alert"`), v2 Design B shell (band, workspace card, .keep, prose, ledger footer).
- Dropped: ads, tracking, old site header/footer, the old service worker and theme settings panel. No storage was in the live tool; none here.

## Self-check (run on a temp copy outside the repo)

- `node --check` on the inline script: pass.
- Playwright (Chromium headless, `file://`): 40/40 checks pass. Covers default v4 list, v7 list with timestamp near now, uppercase / no hyphens / braces, Reset, count 500, bad counts 501/0/-1/1e9/blank/2.5 rejected with the error box, per-row copy, copy all, `uuids.txt` download (3 lines), Escape, theme toggle, `.keep` hidden on file://, no sideways scroll at 320/768/1280, 0 external requests, 0 console or page errors.
- Static: exact P0 CSP meta; no `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, `localStorage`, `sessionStorage`, `fetch`, `XMLHttpRequest`, worker or wasm; `PENDING_STAMP` present.
- Big 5 inputs: empty, zero, negative, huge (1e9) and malformed (fraction/blank) count all show a clear error and generate nothing.

## Notes

- [DECISION] UUID v7 uses one timestamp per run (same as the live tool); the random bits differ per ID, which RFC 9562 allows.
- [DECISION] `crypto.randomUUID` is not used; v4 is built from `crypto.getRandomValues` so the version/variant bits are always set here.
- The two `https://` links (Inspect Annotated Source, View Audit Ledger) are plain anchors like the template; no resource loads from them.
