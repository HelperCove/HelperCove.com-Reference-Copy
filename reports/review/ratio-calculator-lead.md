# ratio-calculator — Step 3 lead review (BLIND_AUDIT), Claude Sonnet, 2026-12-27
Read: tag table, [SEC:constants/messages/fill-message/format-scaled/parse-decimal/compute/dom-helpers/status/render-errors/copy/reset/events-form], forbidden-API grep. Tag table lists 4 [SECURITY] anchors; all 27 [SEC:] anchors exist in the page.
Grep result: no innerHTML/outerHTML/document.write/eval/new Function/storage/fetch/XHR/gradient/box-shadow/@import. Only https links are the two footer/keep links (navigation, not requests).

Findings (ID | sev | anchor+line | problem | fix | status)
- L3-1 | Low | [SEC:events-form] 1183 | Escape anywhere on the page calls reset(), so a stray Escape wipes typed values with no undo. | Documented template shortcut, kept per "keep shortcuts". | Accepted
- L3-2 | Low | [SEC:copy] 1076 | fallbackCopy sets inline style via CSSOM (position/top). Allowed under P0 (CSSOM is not blocked), but not visible to a CSP reader. | No change. | Accepted
- L3-3 | Low | [SEC:parse-decimal] 436 | Number() finite check is redundant after the regex and 12-digit cap (always finite). Harmless guard. | No change. | Accepted
- L3-4 | Low | build report tag table | Table lists hotspots only, not all 27 [SEC:] anchors. | Cannot edit build report; noted here and in fixes. | Accepted
- Merged S2-1 (Low, security report): raw-length cap missing. Accepted, see fixes.

Not run: browser checks (contrast, 320/768/1280, file://), left to QA. No High or Medium findings from the code read.
Rubric rows: logic/limits/messages PASS by read; JSDoc present on every read function; tag table correct.
