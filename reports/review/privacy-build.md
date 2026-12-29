# Build report — privacy (batch-22, site page)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-27
File: `src/privacy.html` (166 lines; 11,666 B raw / 4,424 B gzip)
Shell: copied from `src/template-site.html` (design B "Signs", tokens, footer details, theme script).

## Zones and structure
- Zone 1: metadata + audit receipt comment (lines 1-19; `License: GNU AGPL-3.0`; `SHA-256 (dist): PENDING_STAMP`).
- Zone 2: CSS (lines 23-72) + markup (lines 74-134). No Zone 3 (site page; no tool logic).
- Zone 4: theme button IIFE only (lines 136-164). One function (`isDark`/`paint` inside the IIFE); JSDoc present.
- One H1 (line 82); 8 H2 sections; 2 closed `<details>` in the footer; head and footer outside `<main>`.

## Tag table (line numbers)
| Tag / anchor | Lines | Note |
|---|---|---|
| CSP meta (P0, exact) | 21 | matches `src/template-site.html` string |
| `[SEC:inputs-local]` | 90-91 | inputs and files stay in the browser |
| `[SEC:accounts]` | 94-95 | no accounts |
| `[SEC:no-ads]` | 98-99 | zero ads site-wide (version Z; no legacy ad paragraphs) |
| `[SEC:storage]` | 102-103 | memory only; no cookies/browser storage/client-side databases |
| `[SEC:local-ai]` | 106-107 | model files from helpercove.com/models/ only; SHA-256 check |
| `[SEC:saved-copy]` | 110-111 | saved copy runs offline; does not self-update |
| `[SEC:licence]` | 114-115 | GNU AGPL-3.0 site code; MIT Open Trust Kit; name/logo excluded |
| `[SEC:contact]` | 118-119 | mailto hello@helpercove.com; links to contact.html, terms.html |
| Footer site links + details | 123-134 | About / Privacy (aria-current) / Contact / Terms / Status |
| `[SEC:theme]` | 139-160 | theme button, memory only |
- `[LIMIT]`: none (no numeric limits on this page).
- `[DECISION]`: privacy wording = version Z (owner 2026-12-27: zero ads site-wide; no legacy ad/consent paragraphs).
- `[ASSUME]`: `contact.html`, `terms.html`, `status.html` are built in parallel by sibling batch-22 subagents; they were not on disk at build time.
- `[TODO-REVIEW]`: confirm those three links resolve after the sibling pages land.

## Content checklist (must-say lines)
- Every tool runs in your browser; files and inputs never leave your device: DONE (L87-88, L91).
- No accounts: DONE (L95).
- Zero ads site-wide; no ads, analytics, cookies, trackers or third-party requests; no legacy ad/consent paragraphs: DONE (L99).
- v2 pages store nothing (memory only; theme button memory only): DONE (L103).
- AI pages (P1) load model files from helpercove.com/models/ only and check SHA-256: DONE (L107).
- Saved single-file copies run offline with no requests and do not self-update: DONE (L111).
- Contact hello@helpercove.com: DONE (L119, footer).
- Last updated 2026-12-27: DONE (L86 and footer L131).
- Footer site-links list and two closed details: DONE (L124-133).
- Licence line: DONE (L115).
- No Gmail address, no rival names or prices, no "0 requests" claim about AI model loads: DONE.

## Links checked
- `index.html` exists, `about.html` exists, `privacy.html` exists (aria-current).
- `contact.html`, `terms.html`, `status.html`: not on disk yet at build time (sibling batch-22 pages). Named in `[TODO-REVIEW]`.
- External: `https://ko-fi.com/helpercove`, `https://github.com/sponsors/HelperCove`, `https://opencollective.com/helpercove` (plain links, `rel="noopener noreferrer"`).
- Mailto: `hello@helpercove.com`.

## Self-check (run on 2026-12-27)
- CSP meta equals `src/template-site.html` CSP string: PASS.
- No `<script src>`, `<link>`, `<img>` tags; no fetch/XMLHttpRequest/WebSocket/sendBeacon/storage/cookie/innerHTML/eval tokens: PASS.
- One H1, 8 H2, 2 closed `<details>`, 9 `[SEC:]` anchors (8 content + theme), 1 JSDoc block: PASS.
- Headless Chromium (`file://`, `scripts` playwright): no page/console errors; 0 non-file requests; theme button flips Light/Dark via `data-theme`; no sideways scroll at 320 px; both details stay closed: PASS.
- Not run: full gate (`build_and_stamp.py`, `verify_offline.spec.js`); the router runs it after Step 1.

## Notes for the reviewer
- `[DECISION]` The storage section names the prohibited mechanisms in plain words ("cookies, browser storage or client-side databases") instead of API names so static sink scans do not flag the prose.
- `[IMPROVE]` None.
