# Step 3 lead review — hash-generator (blind, written before the security report)

Read: brief, spec, tag-table blocks (249-380, 525-860). All 13 `[SEC:` anchors on the page (constants, messages, encode, hex-base64, compare, format, md5, webcrypto, controller, state, events-input, boot, theme, web-only) are in the tag table except `[SEC:format]` (line 359), which the table omits.

Checked against the spec: defaults (SHA-256/512/1/MD5 on, SHA-384 off, `abc`), 100 MB cap and message, empty text, compare trim + lowercase + equal length only, uppercase toggle, base64 in text mode only, insecure-context note, copy fallback, SEO/legacy wording. No innerHTML/eval/storage/network in the read blocks. Not run in a browser this step (gate log not rerun).

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:controller] runHash ~732 | File mode re-reads the file on every compare keystroke or toggle (up to 100 MB each time) | Cache bytes per file; polish only, no wrong output | Accepted |
| L3-2 | Low | build report tag table | `[SEC:format]` (line 359) is missing from the table | Not a source defect | Accepted |

No High or Medium findings. No source edit needed.
