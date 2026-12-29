# Wave rebuild — Lead review (Step 3, REVIEWER / BLIND_AUDIT) — 2026-12-29

Reviewer: Freebuff Desktop subagent (independent of the builders). Scope: the 11 rebuilt pages.
Read-only review: no source, receipt, manifest or ledger was edited.

## Pages and sources
Pages: audio-to-text (P1), audio-to-text-no-ai (P0), image-to-text (P1), image-to-text-no-ai (P0),
movie-maker (P2), compress-pdf (P0), pdf-to-word (P0), pdf-editor (P0), merge-pdf (P0),
split-pdf (P2), compress-image (P2).

Sources read: `docs/01-CODING-ANNOTATION-RULES.md`, `docs/04-CODE-REVIEW-PROCESS.md`,
`docs/SECURITY_AND_CSP.md`, `docs/AUDIT_STRATEGY.md`; the 11 `src/<slug>.html` pages and their
visible copy; the 11 `reports/review/<slug>-build.md`; `reports/<slug>.json`; `manifests/tools.json`;
`manifests/models.json` (model notes); `src/index.html` and the 6 category pages; `git show HEAD:src/...`
for removed IDs. Check script: read-only Python (`hc-scratch/wl_checks.py`, `wl_checks2.py`, `wl_text.py`).

## What was checked (all 11 pages)
- Built dist vs receipt vs manifest: size, `csp_profile`, CSP meta string, `sha256_dist` (stamp matches `--verify` rule). All 11 agree.
- Zone markers, function count and JSDoc on every function (all functions have a JSDoc block; an anchor or risk tag may sit between the JSDoc and the function), unique `[SEC:]` anchors, one `MSG` object, no `innerHTML` / `eval` / `document.write` / `new Function` / storage / network API (the only `innerHTML` hits are comments saying it is not used; `fetch(` is the P1 model loader or comments).
- Elements removed vs `HEAD`: none on any page. New IDs only where the rebuild added a feature (compress-pdf 8, pdf-editor 1, split-pdf 1, compress-image 1).
- Trust copy (band trust line, save row or no-AI keep box, drop trust, boundary note, fun fact, support note, sign-off, two closed footer `►` panels, ledger link, skip link): present on all 11 except the boundary note on compress-image (W-L5).
- Claims vs code: limits, formats, page caps, model size, and filter lists on every page match the constants and `manifests/models.json`. Index and category rows, h1, title and labels agree with the manifest.
- Old features: no code block or element was dropped from `HEAD` to now.
- Agent note on accepted limits: none re-reported.

## Per-page verdict (lead)
| Page | Claims | Rules/notes | Trust copy | Verdict |
|---|---|---|---|---|
| audio-to-text | limits/formats match; speed figure differs (W-L7) | zone 1 marker style (W-L4), dup anchor (W-L3) | fun fact conflicts with page (W-L1) | FAIL 1 (shared) |
| audio-to-text-no-ai | matches (100 MB / 1 h, typing aid) | W-L4, W-L3 | OK | CLEAN |
| image-to-text | matches (50 MB, 64 MP, 12 MP, 6,000 px, 20 files, 30 pages, 6 languages, 17.0 MB) | W-L4 | W-L1 | FAIL 1 (shared) |
| image-to-text-no-ai | matches | W-L4 | OK | CLEAN |
| movie-maker | limits (2 GB, 30 min, 30 media, 20 clips, 12 titles, 120 chars, 8,192 px, 40 MP, 10 min, 1080p, 60 fps) match | missing CSS `ZONE 2 END` (W-L2) | OK | CLEAN |
| compress-pdf | matches (20 pages, DPIs 140/100/72/50, q 0.35-0.85, 6 steps, 200 MB) | OK (45 unique anchors, 4 zones) | OK | CLEAN |
| pdf-to-word | matches (LZW/Flate/ASCIIHex/ASCII85/RunLength, 64 MB/256 MB) | OK (59 unique anchors, 83 functions) | OK | CLEAN |
| pdf-editor | matches (200 pages, 150 MB, 2,000 chars, 4,096 px, whiteout stated as overlay) | OK (28 unique anchors); jargon (W-L8) | OK | CLEAN |
| merge-pdf | matches (first 200 thumbnails; first line of text is real, `firstTextLine`) | OK (29 unique anchors) | OK | CLEAN |
| split-pdf | matches (first 60 thumbnails, 132 px, 150 MB, 5,000 cards) | W-L4 | OK | CLEAN |
| compress-image | matches (50 MB, 64 MP, 300 / 256 MB, 12,000 px, 16.7 MP, 4 workers, AVIF browser-only) | OK (47 unique anchors, P2) | boundary note missing while report claims it (W-L5) | CLEAN |

## Findings

**W-L1 | Med | audio-to-text.html:256, image-to-text.html:281 | Fun fact contradicts the page.**
The fun fact on both P1 pages says: "Once the model is saved on your device, you can turn off your
Wi-Fi—the tool will keep working right on your device." The same pages state the model is held in the
tab only: audio-to-text says "The model is not kept between visits; each new visit downloads it again
from HelperCove's model host", and image-to-text says the files are kept "in this tab". A reader can
expect the model to be stored for later offline use. Fix: change the P1 fun fact (generator line
`FUN_AI` in `v2_voice_overhaul.py`, applied to `audio-to-text.html` and `image-to-text.html`) to:
"Fun fact: Once the model is loaded in this tab, you can turn off your Wi-Fi—the tool keeps working
right on your device." The non-AI page wording ("Once this page loads…") is correct.

**Low findings (short list)**
- W-L2 `movie-maker.html:29` — Zone 2 CSS has `ZONE 2 START` but no `ZONE 2 END` before `</style>` (3 START lines, 2 END lines). Add `    /* ===== ZONE 2 END ===== */` before `</style>`.
- W-L3 `audio-to-text.html:1727,1753`, `audio-to-text-no-ai.html:1103,1129` — `[SEC:theme]` appears twice in each file (doc 01 section 3 asks for unique anchors). Pre-existing at `HEAD`; rename one (e.g. `[SEC:theme-init]` for the system-theme listener).
- W-L4 Zone 1 wrapper lines `/* ===== ZONE 1 START: Metadata & Audit Receipt ===== */` / `/* ===== ZONE 1 END ===== */` are missing in audio-to-text, audio-to-text-no-ai, image-to-text, image-to-text-no-ai, movie-maker and split-pdf (they keep the banner line only, like `template-master.html`). The 5 other rebuilt pages have both lines. Add them for a uniform 4-zone contract.
- W-L5 `reports/review/compress-image-build.md:14` lists a "boundary note" in the trust copy kept, but `src/compress-image.html` has no `.boundary` element (only the CSS class in the shared selector list; `HEAD` had none either). The other 10 rebuilt pages carry "Tip: For very large files, a desktop browser with more memory handles them best." Add the line or correct the report.
- W-L6 Stale size/line figures in build reports (later trust-copy commit and scrub fix): movie-maker (859,364 B raw, 899,834 B src, 2,388 lines vs 860,922 B dist, 901,475 B src, 2,401 lines), audio-to-text (68,224 B / 1,777 vs 69,451 B / 1,790), audio-to-text-no-ai (70,916 / 1,146 vs 72,451 / 1,160), image-to-text (227,941 / 1,807 vs 229,187 / 1,820), image-to-text-no-ai (68,479 / 1,022 vs 70,033 / 1,036). Add one "updated figures" line per report; the wave-2 reports (source sizes) are current.
- W-L7 `audio-to-text.html:182` speed sentence says "about 4 seconds for 10 seconds … (about 0.4 times real time)"; `manifests/models.json` says "about 0.3x real time"; the build report measured 3.3-3.9 s for 5.0 s (0.66-0.78x). Align to one approximate figure, or say "faster than real time on a normal laptop" without a fixed ratio.
- W-L8 Jargon in visible copy without a plain-word gloss: movie-maker "Needs WebCodecs." and "Video demuxing, muxing and WebCodecs helpers use Mediabunny 1."; pdf-editor "WinAnsi characters", "the old pdf.js viewer", "WASM". Add a 2-4 word gloss at first use (e.g. "WebCodecs (the browser's built-in video encoder)", "WASM (a compiled module)").

## Observation (not a finding)
`reports/<slug>.json` and `audit/<slug>/AUDIT.md` still carry the old batch signers/steps (e.g. movie-maker batch-11, compress-image batch-03) while `sha256_dist` already matches the rebuilt dist. New rows, entries and receipts for the wave rebuilds belong to Steps 3-9 and were not written here.

Verdict: FAIL 1
