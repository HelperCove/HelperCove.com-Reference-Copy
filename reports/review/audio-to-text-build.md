# Build report: audio-to-text (P0, no AI)

- File: `src/audio-to-text.html`; raw 65,115 B / gzip 19,134 B (stamped dist).
- Zones: Zone 1 receipt Y, Zone 2 markup+CSS Y, Zone 3 pure logic Y, Zone 4 DOM Y. Functions: 34 own + `_shared/image-io.js` (included via build, unchanged).
- CSP: P0 exact. Model(s): none.
- Features: honest transcript typist (not speech recognition). Open MP3/WAV/M4A/OGG (picker, drag-drop, local decode via Web Audio); Play/Pause, seek, speed 0.25x-2x, jump back 1-30 s (button, J or ArrowLeft), A-B loop with Set A/B and typed times, timestamp insert (button, T, Ctrl+Enter in the box), text box with word/char count, Copy, Download .txt, Download .srt (cues from `[m:ss]`/`[h:mm:ss]` lines), Clear, Reset; links to `audio-to-text-ai.html`.

> **Superseded by the `signs-1 refresh` section below (2026-12-25).** The old line numbers in this table are kept for history only. Use the refreshed lines.

| Tag | Lines |
|---|---|
| [LIMIT] | 244 (100 MB), 246 (1 hour), 418 (file checks), 733 (1-hour decode cap) |
| [SECURITY] | 403 (download name), 519 (textContent), 733 (bytes stay local), 837 (clipboard) |
| [DECISION] | 467 (timestamp lines are the only .srt timing), 506 (escaped SRT arrow, see bug below), 557 (Web Audio player because P0 blocks media-src) |
| [TODO-REVIEW] | none |
| [ASSUME] | none |

Features changed/dropped vs live tool: new tool (no live version). The player uses decoded Web Audio instead of an `<audio>` element: P0 CSP has no `media-src`, so `<audio src="blob:...">` is blocked by `default-src 'none'` (verified in Chromium). `[DECISION]` recorded in file. Limits chosen: 100 MB / 1 hour (decoded PCM stays in RAM: about 0.35 MB per second stereo), stated on the page.

Self-check:
- CSP meta present and equal to P0; zero network (Playwright: 0 own requests after load, no page errors).
- No `innerHTML` (word only in the "never innerHTML" note); names and messages use textContent.
- Big 5 tried (Playwright, temp script): no file (Play/Download show MSG values), 0-byte file, text file renamed `.txt` (rejected), text file renamed `.mp3` (decode rejects, controls disabled, clear message), unicode/emoji file name shown as text. Play, pause, speed 2x, jump back, A-B loop wrap, bad loop range, timestamp insert, .txt and .srt downloads (cue text and times) verified on a generated sine WAV. Over-1-hour refusal is code-checked, not played (no 1-hour fixture generated).
- Build script bug found (not fixed, per rules): `minify_html` in `scripts/build_and_stamp.py` runs `re.sub(r"<!--.*?-->", "", body, re.DOTALL)` over the whole HTML body, including `<script>`. `_shared/image-io.js` contains the JS string `"<!--"`, and the SRT arrow string `" --> "` closed that fake comment, deleting the code between them in the dist file (syntax error). Workaround in this file: the arrow is `" \u002d-> "` in source (same runtime text). Fix suggestion for the owner: strip HTML comments only outside `<script>`/`<style>` blocks.
- Official spec: `DIST_REPO=../HelperCove.com-Download-Copy npx playwright test scripts/verify_offline.spec.js` -> audio-to-text P0 test PASS.

## signs-1 refresh (2026-12-25, design B "Signs")
- Dist now raw 69,658 B / gzip 20,665 B; sha256 ea4803bc7223da704b1acfbbc7b9e7a273b7cf74b753a4f4d3d3fbeb6f4ce7f0. Zone 1 receipt and CSP line unchanged.
- Anchors: 13 `[SEC:]` blocks (added `[SEC:theme]` 1060, `[SEC:web-only]` 1100, which also removes href on `a[data-home]`). Twin links (prose and AI link) now carry `data-home`.
- Refreshed tag lines: [LIMIT] 404, 435, 750; [SECURITY] 420, 536, 750, 854; [DECISION] 484, 523, 574; [TODO-REVIEW]/[ASSUME] none.
