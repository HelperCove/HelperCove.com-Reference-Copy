# Lead review — office-metadata-cleaner (batch-33, Step 3 REVIEWER, blind)

Read: spec, build report tag table, Zone 1/2 markup, Zone 3 L2981-3587 (fflate vendor not re-read), Zone 4 L3589-3885. 27 `[SEC:]` anchors in page = 27 in tag table list; line numbers match.

Spec match: SEO title/description exact; 3 FAQs exact; messages (READ_ERR, TOO_LARGE, NO_META) exact; empty core/app XML exact; fields list (core 9, app 4, custom count) exact; limit 50 MB in constant; rename `-cleaned`; entry count check after re-zip; P0 CSP present; no innerHTML/eval/storage/network; textContent only for removed values.
Test rows 1-10 are covered by the code paths read (not re-run here; gate log owns that).

| ID | Sev | Anchor + line | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Med | [SEC:zip-entries] 3290 | `unzipSync` inflates every entry with no total unpacked size cap. A 50 MB ZIP bomb can expand to GBs and freeze or crash the tab (main thread). Spec names only the 50 MB input cap, no unpacked cap. | Use the `filter` callback (already present) to reject when the sum of `info.originalSize` passes a named constant; error maps to READ_ERR. Constant value is a new number not in the spec: flag to lead/owner. | Open |
| L3-2 | Low | [SEC:events-file] 3707 | `#fileInput` value is not cleared after an error or a result, so choosing the same file again fires no `change` event. | Clear `fileInput.value` after the File object is taken in `handleFile`. | Open |
| L3-3 | Low | prose L178, rules L160 | "Every other part is kept byte for byte ... including its stored or compressed form": deflated entries are re-deflated at level 6, so compressed bytes can differ; decompressed content is identical. Claim slightly overstated. | Word as "content kept byte for byte; stored stays stored, compressed stays compressed". Copy wording only. | Open |

No High findings. Design B: shell order, hue-pdf body, tokens only (no gradient, shadow, web font found by grep), theme button and file:// hide wired.
