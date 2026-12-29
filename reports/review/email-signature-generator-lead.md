# email-signature-generator — Step 3 lead findings (BLIND_AUDIT, Sonnet)

Read: build report, [SEC:] blocks constants..output-compact (288-681), state..events-form (815-1283). Tag table lists all 36 [SEC:] anchors (Grep matches).
Not run: browser checks (contrast, 320/768/1280, file://); relied on build report smoke (35/35) and gate log not opened.

Checked OK: no innerHTML/eval/new Function in read blocks; no storage/network; esc() on every user value in HTML output; normalizeUrl blocks javascript/data/vbscript/file and bad chars; accent is HEX_RE-checked before use in style; photo data URL regex + cap; font/spacing numbers parsed with parseInt+isFinite+range; limits in LIMITS; MSG object holds text; JSDoc on every read function; submit blocked.

| ID | Sev | Anchor + line | Problem | Fix | Status |
| :-- | :-- | :-- | :-- | :-- | :-- |
| L3-1 | Low | [SEC:photo-load] 1214 | JSDoc says a too-large photo "keeps the current avatar", but code sets photoData = "" and drops the old photo | Doc wording only: say the photo is cleared | Open |
| L3-2 | Low | [SEC:detail-rows] 591, [SEC:output-compact] 669 | Phone with no digits (e.g. "abc") gives href "tel:" (empty) | Accept: harmless, label still shows typed text | Open |
| L3-3 | Low | [SEC:detail-rows] 594 | Email always becomes mailto: even when it fails EMAIL_RE; a warning is already shown | Accept: documented in build report | Open |

No High or Medium findings from code read. Design B visuals unverified here.
