# Lead review: audio-to-text-no-ai (Step 3 REVIEWER, BLIND_AUDIT) — 2026-12-25, Claude Sonnet
Static read of src/audio-to-text-no-ai.html (all blocks). No build, no runtime, no browser run. Written before opening the security report.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:controller] L752-L802 `loadAudioFile` | Each pick starts `arrayBuffer` + `decodeAudioData` at once. The `loadSeq` check only drops stale results, so repeated picks run several decodes of files up to 100 MB in parallel. The 1-hour cap (L789) is tested only after full PCM is allocated. | Serialize: one decode at a time, keep only the newest pending file. | Open |
| L3-2 | Low | build report tag table | Refreshed tag lines do not match the file (actual: [LIMIT] 261, 263, 435; [SECURITY] 420, 750, 854). Source has 14 `[SEC:]` names, report says 13. | Doc note only; no code change | Open |
| L3-3 | Low | Zone 1 receipt L18-L21 | Lead/Security/QA lines still hold placeholders. | Router stamps these at sign-off | Open |
| L3-4 | Low | [SEC:theme] L1060-L1098, [SEC:web-only] L1100 | Theme and web-only code sit outside the controller IIFE, so `isDarkTheme` and `paintThemeButton` are globals. Works; no risk found. | None | Open |
| L3-5 | Low | CSS L55 | `input{width:100%}` makes loop A/B text boxes full row width inside `.row`. Wraps, no sideways scroll expected. UNVERIFIED at 320 px. | None | Open |

Rubric (static only):
- 1 CSP/0-net: meta equals P0 (L30); no fetch, XHR, storage or CDN in page code. Runtime UNVERIFIED.
- 2 Security: textContent only; no innerHTML/eval; download name through `HCImg` (shared include, not read); clipboard on click only; `.srt` arrow escaped.
- 3 Big 5: guards present for no file, empty, wrong type, corrupt, over-size; not run here.
- 4 A11y/theme: tokens only, no gradients, shadows or web fonts in CSS; theme button and file:// handling read OK. Contrast and widths UNVERIFIED (not run).
- 5 Size: 69,658 B per report. 6 Sync: not checked. 7 Design B: shell order, hue class `hue-av`, band, workspace, `.keep`, prose, footer with 2 closed panels all present.
- JSDoc and `[SEC:]` anchors match the code; every function has a header or JSDoc.
