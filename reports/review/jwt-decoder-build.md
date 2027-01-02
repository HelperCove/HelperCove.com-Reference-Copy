# jwt-decoder — build report (batch-42, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/jwt-decoder.html` — 1 file, 1,133 lines, 57,927 B raw / 16,697 B gzip. Dist SHA is set by the gate; the SHA line says `PENDING_STAMP`.
- **Zones:** Y — Zone 1 receipt (L1-21), Zone 2 CSS (L29-136) + markup (L140-274), Zone 3 logic (L286-667), Zone 4 controller (L669-1130).
- **Functions:** 41 named `function` declarations (including 1 async), each with a JSDoc header; anonymous callbacks stay inside helpers.
- **`[SEC:]` anchors:** 19, all unique, each block under 60 lines.
- **CSP:** P0 exact (L32): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No library, no model, no external assets, no storage, no network.

## Risk tags (line numbers)

| Tag | Lines |
|---|---|
| `[SECURITY]` | 414 (token text parsed with atob/JSON.parse only), 560 (claim values to DOM via textContent), 888 (copy of header/payload JSON only) |
| `[LIMIT]` | 288 (`LIMITS`: token 16 KB, debounce 200 ms, clock skew 300 s, far-future 100 years, max date 253402300799 s) |
| `[DECISION]` | 296 (hash map + public demo token), 795 (memory-only state and sequence counter) |
| `[TODO-REVIEW]` | none |
| `[ASSUME]` | none |

## `[SEC:]` anchor index

constants 287 · messages 300 · encoding 333 · base64url 370 · parse-token 413 · decode-jwt 450 · claims-status 486 · claims-table 559 · signature 609 · dom-helpers 670 · render-claims 740 · render 770 · state 794 · verify-ui 829 · copy 887 · events 960 · keyboard 1016 · init 1032 · theme 1053 · web-only 1103

## What was built vs the spec

- Token input (blank, placeholder `eyJhbGci...`), 16 KB limit, all whitespace removed, optional `Bearer ` prefix removed in any case, live decode with 200 ms debounce plus Decode button, Load demo token (public sample from spec test 1) and Clear.
- Three parts required; header and payload must decode from base64url as UTF-8 JSON objects (arrays/null rejected); exact errors: `A JWT needs three parts separated by dots`, `Header is not valid base64url JSON`, `Payload is not valid base64url JSON`.
- Header and payload pretty JSON with Copy header / Copy payload buttons (clipboard API with textarea + `execCommand("copy")` fallback, inline `Copied!`), copy buttons disabled until a token decodes.
- Claims table for the present registered claims in order iss, sub, aud, exp, nbf, iat, jti: raw value, local date/time via `Intl.DateTimeFormat`, and status (`expired`, `valid (in N …)`, `not yet valid`, `warning (issued in the future)`).
- Expiry banner: `No exp claim`, `Expired N ago`, `Expires in N`, `Expires far in the future` (millisecond-sized exp values). `claimStatus(payload, nowSec)` follows the spec (exp ≤ now expired; nbf > now not yet valid; iat > now + 300 warning; else valid).
- Signature section: hex (lowercase, no separators) and base64url text, `(empty)` for alg none, `(not valid base64url)` for a bad signature part.
- Optional HMAC verification section: password secret input (never stored, never logged, not copied), algorithm read from the header, WebCrypto `importKey`/`verify` for HS256/HS384/HS512, badge `Signature valid for this secret` / `Signature does NOT match this secret` / `Not verified`, and banner `Decoded locally — signature not verified` plus verified/not-match variants. `alg: none` and non-HS algorithms show a clear unavailable note and are never shown as valid.
- SEO title and description are exact to the spec; 3 FAQs use the spec wording; Design B "Signs" shell with `hue-text`, category link `writing-tools.html` ("Writing and text"), .keep, footer, 2 closed details, theme button, `file://` hides `[data-web-only]` and drops brand/category hrefs.

## Self-check

- `node --check` on the page script: PASS. Static scan: 0 `innerHTML`/`outerHTML`/`document.write`/`eval(`/`new Function`/storage/network calls; only GitHub links in the footer/keep block.
- Node test of Zone 3 on a temp copy outside the repo: 36/36 checks pass — spec cases 1-10 (demo decode, valid and wrong secret, 2 parts error, header not JSON, claimStatus exp/nbf, UTF-8 `Zoë`, alg none decodes and is never valid, `Bearer ` plus spaces), plus empty input, 16 KB limit, array header/payload rejected, padding and bad characters, expiry banner forms (no exp, 3 days ago, 2 hours, far future), local date far future, HS384 available, RS256 unavailable, empty secret disabled, signature hex/base64url/empty/bad markers.
- Headless Chrome (`file://`) smoke on a temp copy with an added test script: demo token decodes (`John Doe`, `iat 1516239022`), 64-char hex signature, 2 claim rows, status text, expiry banner `No exp claim`, badge `Not verified`; valid secret shows `Signature valid for this secret`; wrong secret shows `Signature does NOT match this secret`; `a.b` shows the three-parts error and clears outputs; Clear empties token, secret and status. Theme toggle works, saved-copy mode hides web-only rows and removes brand/category hrefs. Window scroll width ≤ inner width at 768 and 1280 px (headless minimum window was ~500 px, so 320 px was not measured; the claims table sits in an overflow-x wrapper).
- Not run: the repo gate (left to the router), the 320 px exact width, real screen-reader and print checks, Firefox/Safari.
- Spec note: test case 5 uses `bm90LWpzb24` (`not-json`) as the header segment, which the page rejects as `Header is not valid base64url JSON`; the same error also covers valid base64url that is not JSON.

## Notes and decisions

- `[DECISION]` Hex signature is shown as lowercase hex without spaces (simple to compare byte by byte).
- `[DECISION]` If the signature segment is not valid base64url, the token still decodes (header/payload are readable) and verification shows `The signature part is not valid base64url.` instead of claiming a match.
- `[DECISION]` `exp` values above 100 years ahead and dates beyond year 9999 show `far future` so millisecond-sized values do not render nonsense.
- `[IMPROVE]` HMAC verification needs WebCrypto; the page shows a clear note when `crypto.subtle` is missing. RSA/ECDSA and issuer/audience checks stay out of scope (spec).
