# xml-formatter-validator — Step 1 build report (Freebuff, batch-12)

Built: `src/xml-formatter-validator.html` (new, single file, P0 CSP only). Date: 2026-12-26.
Source: live v1 `v1-site\XmlXpathFormatterValidator` (`assets/calc.js`, `assets/app.js`).
Language: plain JS, no library, no AI, no storage, no network, works from `file://`.

## Size and shape
- Size: 74,284 B raw / 20,738 B gzip; 1,570 lines. Zones 1-4 present with markers Y/Y/Y/Y.
- Functions: 56 named functions, all with a JSDoc header. `[SEC:]` anchors: 39, all unique.
- Body class `tool hue-text`; shell and CSS from `src/template-master.html` (exact P0 CSP line).
- Engine parity vs live `assets/calc.js`: 1,299 checks, 0 differences (format 2/4/tab, minify, validate, JSON with `@`/`_`/empty prefix, 45 inputs incl. all error paths, actions and option errors).
- Build report tag table is below; SHA-256 (dist) stays `PENDING_STAMP` (router stamps it).

## Tags (line numbers)
| Tag | Line | Note |
| :-: | :-: | :--- |
| [LIMIT] | 256 | constants header: all caps named here |
| [LIMIT] | 257 | `MAX_INPUT_CHARS = 2000000` (live parity) |
| [LIMIT] | 258 | `MAX_PREFIX_CHARS = 8` (live parity) |
| [LIMIT] | 1153 | `DEBOUNCE_MS = 120` typing debounce |
| [LIMIT] | 1154 | `COPY_MSG_MS = 4000` copy/download feedback |
| [SECURITY] | 418 | entities: only the 5 built-in + numeric refs decode; unknown = error, never fetched |
| [SECURITY] | 464 | own strict text parser only; no DOMParser, no eval, no markup execution |
| [SECURITY] | 614 | DOCTYPE (incl. internal subset) skipped, never resolved (XXE) |
| [SECURITY] | 1177 | results written with `textarea.value` / `textContent` only; no markup sinks |
| [SECURITY] | 1318 | clipboard copy of the output text only; no network call |
| [SECURITY] | 1404 | Blob URL from output text only, revoked; no network call |
| [DECISION] | 1483 | Escape resets only when focus is outside textarea/input/select |
| [TODO-REVIEW] | — | none left open |
| [ASSUME] | — | none |

## Features kept (vs live)
- Own strict XML parser (no DOMParser): Format (2 spaces / 4 spaces / tab), Minify, Validate only, Convert to JSON.
- Well-formedness errors as `Line N: message` in the status line (same texts as live `calc.js`); live update as you type.
- XXE safety: DOCTYPE and internal `<!ENTITY>` subsets skipped and never resolved; only the 5 predefined entities and numeric character references decode; unknown entity = error with line.
- JSON rules: text-only element -> string; attributes/children -> object; attributes with prefix (`@` default, editable, max 8 chars); repeated siblings -> array; text under `#text`; empty prefix lets child names win; prefix == text key rejected.
- Sample XML (same text as live), Copy output (Clipboard API + execCommand fallback), Clear/Reset, character counters, 2,000,000-character input cap, `aria-invalid` on parse errors.

## Features added / dropped
- Added: Download output as `helpercove-xml-formatter-validator.txt`; Reset button label; Escape reset outside fields; polite copy/download feedback (`#copy-msg`); runs and inspect links removed on `file://` (`[data-web-only]` hidden, brand/category lose href).
- Added for speed (same results): sticky regex for closing tags and lazy line numbers for elements (line computed only on error), so large inputs stay linear.
- Dropped: ads, adsbygoogle, `/assets/theme-init.js`, shared site header/footer, breadcrumb, JSON-LD/FAQ schema, related links, `window` globals (the live engine exposed `XmlFormatterCalc`; v2 code is page-local).
- Not in v2: XPath (live tool did not include it either; URL name is historical).

## Self-check (temp copy under `hc-scratch/sbx-xml-formatter/`, repo file byte-identical)
- Static: CSP equals template P0; 4 zones; 39 unique anchors; 56/56 functions documented; no `innerHTML`/`eval`/storage/fetch/worker; only GitHub source + ledger URLs in the file.
- Headless Chromium (`file://`, network off context not needed: 0 non-file requests): 85/85 checks pass — shell, `file://` hiding, empty state, run on empty, sample format/minify/validate/JSON, prefix `_` and `#text` error, indent 4/tab, error lines (mismatch, unclosed, XXE entity), DOCTYPE note, whitespace-only, CDATA re-escape, 2,000,001-char error, 220 KB (20,001 elements) formatted in ~430 ms, copy ("Output copied."), download (name + content), Reset, Escape rules, XSS payload stays text, light/dark contrast >= 7.3:1 on all checked pairs, no sideways scroll at 320/768/1280 px in both themes, tap targets >= 44 px, all fields labeled, 0 console errors.
- Not run: repo gate (`build_and_stamp.py`), real OS clipboard paste, screen reader.

## Notes for reviewers
- `[DECISION]` Escape reset: the template resets on Escape everywhere; here Escape inside the textarea/select/input is ignored so typed XML is not lost. Verify wording in prose.
- `[ASSUME]` Tag names and attribute names follow the live ASCII pattern `[A-Za-z_:][A-Za-z0-9_.:-]*` (live parity); full Unicode NCName is not accepted.
- `[IMPROVE]` None needed for P0; JSON keeps all values as strings (live parity, noted in prose).
