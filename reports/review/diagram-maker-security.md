# diagram-maker — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-27 · Model: Codex · Static audit plus isolated Node validator checks; browser checks not run.
CSP: exact P0 match; no network/storage or executable HTML sinks found. SVG values escaped; local blob downloads use fixed names. Numeric style inputs use Number() with bounded fallback/clamping; units/Intl.NumberFormat are N/A.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:project-validate]+785 | Object.assign copies arbitrary imported keys and invokes the __proto__ setter. Node confirmed an accepted shape inherits an attacker marker and retains unknown fields; this changes the shape prototype (no global pollution demonstrated) and retains unbounded extra data across history snapshots. | Construct an allowlisted shape from validated own fields; discard unknown keys and __proto__/constructor/prototype. | Open |
| S2-2 | Med | [SEC:export]+1744–1758 | PNG dimensions/pixel area have no cap before image decode or canvas allocation. One accepted 20,000-square shape at 2× requests 40,096-square output: 1,607,689,216 pixels, about 6.43 GB raw RGBA; larger bounds are allowed. Browser refusal/catch occurs after the resource request. | Add named maximum dimensions/pixel area and MSG error; reject or safely downscale before creating the SVG image/blob. | Open |
| S2-3 | Low | [SEC:constants]+311 (build tag table) | Tag table does not list every SEC anchor: constants, messages, tools, ids, board, geometry, svg-bounds, templates, state, status, coords, panel, hit, pointer, zoom, style-panel, tools-buttons, keyboard, theme, web-only, listeners, boot are omitted. | Add every SEC anchor and bounded read range to the build tag table in its authorized workflow. | Open |
| S2-4 | Low | [SEC:project-validate]+773–808 | Validation errors are inline strings outside MSG, contrary to the single-message-object requirement. | Move validation messages into named MSG keys. | Open |
Evidence: isolated Node execution of the constants/board and validator blocks reproduced S2-1 and calculated S2-2 without allocating a canvas. Labels/ARIA, inline editor keys, shortcut guards and listener wiring inspected statically.
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 (Codex, 2026-12-27)
S2-1 (L3-2) | Fixed | [SEC:project-validate]+786-806 | Node: hostile keys dropped, prototype unchanged, text/colour preserved, history JSON round-trip valid.
S2-2 (L3-4) | Fixed | [SEC:constants]+320; [SEC:export]+1747-1757 | Nine instrumented Node handler cases passed: oversized/side/area boundaries and ordinary 1x/2x; rejection before blob URL/Image.
Scope: fixed security blocks only; no browser rasterization or full-suite rerun. S2-3/S2-4 remain Accepted; no new findings.
CLEAN
