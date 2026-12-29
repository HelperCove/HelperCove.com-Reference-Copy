# xml-formatter-validator Step 3 lead audit (written before opening the security report)
Read: controller, state, render, copy, download, events, theme, web-only blocks (1130-1569); parse-element, json-element, json-convert, constants. CSP checked by Grep.
Rubric: CSP/0-Net PASS (P0 meta, no fetch/XHR/storage/innerHTML/eval/DOMParser). Design B not browser-tested (UNVERIFIED; Grep found no gradients, shadows, web fonts).

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-: |
| L3-1 | Med | [SEC:parse-element] 560, 596-597 | `seen = {}` is a plain object; an attribute named `__proto__` is never recorded, so a duplicate `__proto__` attribute validates | `seen = Object.create(null)` | Open |
| L3-2 | Med | [SEC:json-element] 1049, 1110 | `obj = {}` / `result = {}`: element or attribute named `__proto__` sets the prototype and vanishes from the JSON output | build with `Object.create(null)`; JSON.stringify still lists own keys | Open |
| L3-3 | Med | [SEC:json-element] 1058, serializers | deep nesting recurses (elementToJson, pretty/min serialize) and can throw RangeError; runNow has no try/catch, so the status line stays stale | catch RangeError in transformXML and return a failure message | Open |
| L3-4 | Low | build report tag table | table lists tags only, no [SEC:] anchor ranges | note in fixes report | Open |
Controller, copy, download (fixed name MSG.file), Escape [DECISION], theme and file:// handling: no findings.
