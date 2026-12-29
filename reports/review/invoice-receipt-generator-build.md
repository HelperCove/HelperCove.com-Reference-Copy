# Invoice & Receipt Generator — Step 1 build report (batch-13)

- Page: `src/invoice-receipt-generator.html`. Live copy `v1-site\InvoiceReceiptGenerator` (`/work-and-business/invoice-receipt-generator/`, rank 36).
- Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-26. Verdict: DRAFT.
- Size: 106,703 B raw / 28,213 B gzip (budget <= 10 MB / <= 3 MB). 2,137 lines.
- CSP: exact P0 (`default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`). Body class `tool hue-money`.
- Design B "Signs": 4 zones; `.keep` (Download + source link); 2 closed footer `<details>`; `[data-web-only]` hidden on `file://`; light and dark themes.
- Zones: Zone 1 metadata L1-28, CSS L29-166, Markup L170-388, Zone 3 Pure Logic Engine L391-956, Zone 4 DOM Controller L958-2134.
- Code: 103 named functions with JSDoc; 33 unique `[SEC:]` anchors; one `MSG` object; `textContent`/`.value` only; no storage, no network, no worker, no eval.

## Tag table
| Tag | Lines |
|---|---|
| `[SECURITY]` | 813 (logo file read), 1237 (row build), 1655 (download), 1692 (clipboard), 1788 (backup export) |
| `[LIMIT]` | 395 (whole-cent caps + item/qty/rate/line/total caps), 401 (items per sheet), 415 (logo data URL cap) |
| `[DECISION]` | 959 (no storage), 1087 (accent bar), 1803 (server-free print), 1834 (Escape = Reset) |
| `[ASSUME]` | 673 (14-day default term, `<input type="date">` ISO text) |
| `[SEC:]` anchors | 33: constants:392, messages:445, parse-numbers:472, compute-line:544, compute-totals:561, format-money:602, dates:674, document-names:737, logo-check:814, text-caps:836, backup-build:858, summary-build:905, state:960, notice:995, autogrow:1021, doc-type:1044, accent-ui:1088, currency-ui:1122, date-ui:1160, recalc:1189, items-render:1238, items-edit:1348, logo-ui:1492, file-download:1656, copy-summary:1693, backup-export:1789, print:1804, duplicate:1821, reset:1835, events-toolbar:1904, theme:2046, web-only:2094, init:2107 |

## Features
- Kept from live: invoice / receipt / quote doc types; 7 currencies; 5 accent colours; whole-cent line, discount, tax and total maths; 200 line items; duplicate (+1 number); clear items; print / save as PDF with a dynamic print title; JSON backup; logo add / remove / scale (PNG or JPG up to 5 MB, 300 px wide); keyboard flow; auto-grow rows.
- Added for v2: Copy summary; Download summary (`helpercove-invoice-receipt-summary.txt`); Reset button and Escape reset; honest no-storage copy.
- Dropped vs live (marked `[DECISION]` / `[ASSUME]`): `localStorage` autosave (v2 has no storage; memory only), ads, tracking, service worker, shared header/footer, breadcrumb, JSON-LD and related links.

## Self-check
- Static: exact P0 CSP; no `innerHTML`, `eval`, `new Function`, `document.write`, storage, fetch/XHR/worker; 0 outside URLs in markup (only the two GitHub ledger/source links).
- Headless Chromium from `file://` with network off, on a temp copy in `hc-scratch/sbx-invoice-receipt`: **107/107 pass**; 0 requests, 0 page errors, 0 console errors, 0 CSP violations. Covers money, tax/discount caps, currencies, receipt stamp, duplicate, copy/download/backup, logo limits, XSS payload stays text, Escape reset, print media hides controls, contrast >= 4.5:1, no sideways scroll at 320/768/1280.
- Fix found in self-check: `.table-scroll` was not a containing block, so the `.sr` header text added 320 px scroll width; added `position:relative` (CSS line 132). Risk tags were added after the first run; test was rerun after both edits.
- Not run: the repo gate (the router runs it), a real OS clipboard write, the print dialog, a screen reader.

## Open notes for review
- Step 3 lead/fix and Steps 2/5 reviewers: logo handling is local only (canvas scale, data URL capped at 1,500,000 chars); SVG is refused by `file.type` check.
- Backup JSON keeps the live schema `helpercove.invoice.backup v1`; unknown docType/currency/accent fall back, items over 200 are cut.
