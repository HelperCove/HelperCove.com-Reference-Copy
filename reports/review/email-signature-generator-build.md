# email-signature-generator — build report (batch-15, Step 1 BUILDER, Freebuff)

- **Page:** `src/email-signature-generator.html` — Email Signature Generator (live path `/work-and-business/email-signature/`, rank 100)
- **Size:** `76,782 B raw / 21,020 B gzip` (src). Dist size is written by the gate.
- **Zones:** 1 receipt Y · 2 CSS + markup Y · 3 pure logic Y · 4 DOM controller Y (4 zone markers present)
- **Functions:** 37 (every one has a JSDoc header); **[SEC:] anchors:** 36
- **CSP:** P0 exact meta line from `template-master.html` (`connect-src 'none'`); no storage, no network, no worker/wasm, no external resources.
- **Design B "Signs":** category band (`Work & Business`, `hue-work`), workspace card, `.keep` (Download + Inspect Annotated Source, `data-web-only`), prose, footer with ledger link and 2 closed `<details>`; light and dark themes.

## Tag table (line numbers in src)

| Tag | Line | Note |
| :-- | :-- | :-- |
| [SECURITY] | 397 | `[SEC:parse-url]` user link text becomes href only after scheme/shape check |
| [SECURITY] | 439 | `[SEC:sanitize]` lengths and allowed sets; photo data URL regex + char cap |
| [SECURITY] | 1226 | `[SEC:events-form]` form events refresh preview/output; photo input handled separately |
| [LIMIT] | 289 | `LIMITS` object: text lengths, 6 socials, 300 KB photo, 400,000-char data URL, 10–24 px, 4–28 px |
| [DECISION] | 299 | system font stacks only (no web fonts, no remote loads) |
| [DECISION] | 307 | five templates match the live tool |
| [DECISION] | 310 | accent presets come from the live tool |
| [ASSUME] | — | none |
| [TODO-REVIEW] | — | none |

## Anchors

constants 288 · messages 319 · defaults 354 · escape 382 · parse-url 396 · photo-check 423 · sanitize 438 · initials 481 · input-issues 496 · validate 515 · socials-safe 541 · avatar 559 · detail-rows 577 · heading 609 · build-base 630 · output-compact 653 · output-minimal 683 · output-card 700 · output-modern 721 · output-classic 748 · build-html 771 · build-plain 788 · state 815 · dom-helpers 820 · status-line 846 · collect 876 · preview-render 911 · update 1022 · social-rows 1040 · fill-form 1076 · clipboard 1105 · select-source 1161 · photo-load 1178 · events-form 1225 · theme 1285 · web-only 1334

## Features vs live copy

- **Kept:** all form fields (name, title, company, email, phone, website, address, banner); 5 templates (classic, compact, card, modern, minimal); 5 fonts; font size 10–24; spacing 4–28; accent hex plus 6 preset swatches; photo shape; photo upload (type check, 300 KB cap, canvas downsize 160→120→96 px, data-URL cap); initials avatar; social links (max 6, add/remove); live preview; rich HTML output with inline table styles and escaped text; plain-text output; URL normalizer (blocks `javascript:`, `data:`, `vbscript:`, `file:`; allows `mailto:`/`tel:`/http/https; adds `https://`); warnings (empty name, bad email) and errors (bad website/social links); badge ranges for accent/size/spacing; Copy signature (Clipboard API + fallback select); Copy plain text; Select all HTML; Reset; paste guides (Gmail, Outlook on the web, Apple Mail, Thunderbird); FAQ.
- **Changed:** preview is drawn with DOM nodes and `textContent` only (no `innerHTML`); email links are always `mailto:` (plain text if not matching the email shape is still shown as typed); page has no storage.
- **Dropped:** Save profile / restore from `localStorage` and the matching FAQ item (P0 rule: no storage; details stay in page memory); ads, shared site header/footer, service worker, JSON-LD and meta tags of the old site.
- **Added:** `.keep` download panel, audit ledger link, privacy details, theme toggle behaviour of the template.

## Self-check

- `node --check` on the inline script: PASS.
- Static scan: 0 `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`, 0 storage APIs, 0 network APIs, 0 external `<script src>` / resource URLs (only the 2 GitHub links in `.keep` and footer).
- Playwright temp-copy smoke (`file://`, temp copy in the system temp folder): **35/35 PASS** — default profile, 5 templates distinct, empty/bad/huge inputs, XSS payloads escaped with no script run, blocked links dropped, social add/cap 6, reset, swatch, copy/select messages, theme toggle, `.keep` hidden on `file://`, no sideways scroll at 320 px, targets >= 44 px, 0 requests, 0 console/page errors.
- `[IMPROVE]` notes: none blocking. `[ASSUME]`: the accent presets include plum `#7e22ce` from the live tool; it is a user-selectable chip, not page styling.
