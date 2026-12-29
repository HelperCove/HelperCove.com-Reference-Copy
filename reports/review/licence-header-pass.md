# Licence-header pass (Zone 1 header) — 2026-12-27

Owner instruction 2026-12-27: page headers say `License: MIT` while `LICENSE` is GNU AGPL-3.0.
This pass changes only the licence line and own-code notes; no tool logic, markup, CSS or CSP changed.

## Change
- `src/*.html` (103 files: 100 tools + `index.html` + 2 templates): Zone 1 line 7
  `License:          MIT (Public Utility - Zero Ads, Zero Tracking)` ->
  `License:          GNU AGPL-3.0 (Public Utility - Zero Ads, Zero Tracking)`.
  Same change in the 2 files that use the em-dash variant (`compress-pdf`, `pdf-to-word`).
- Own-code notes `(MIT, same project)` -> `(AGPL-3.0, same project)`: 22 notes in 14 files.
- Third-party licence notes are unchanged (model / library licences stay as written).

## Third-party MIT / other licence notes kept in Zone 1 headers
- `audio-to-text-ai.html:8: Formula/Source:   OpenAI Whisper tiny.en (MIT) via the Xenova/whisper-tiny.en`
- `audio-to-text-ai.html:11: onnxruntime-web 1.14.0 (MIT) wasm backend. Audio is decoded and`
- `qr-code-generator.html:8: Formula/Source:   qrcode-generator 2.0.4 (MIT, Kazuhiko Arase) vendored inline; ISO/IEC 18004 QR Code, byte mode, versions 1-40`
- `zip-unzip.html:8: Formula/Source:   PKWARE ZIP APPNOTE 6.3.10; fflate 0.8.4 (MIT) for DEFLATE and ZIP read/write`

## Build and verify
- `python -I scripts/build_and_stamp.py`: rc 0 (101 dist pages rebuilt: 100 tools + index).
- `python -I scripts/build_and_stamp.py --verify`: rc 0.
- Playwright gate (`verify_offline.spec.js`, `verify_content.spec.js`): see `reports/review/licence-pass-gate.txt`.

## Stamps, receipts, ledgers
- Receipts updated (`sha256_dist` = new dist hash): 97 pages that were PASSING before the pass.
- Ledger snapshots updated (Dist Size + SHA-256 only): 97 ledgers.
- Status after rebuild: PASSING 97, BUILT-NOT-SIGNED 3 (same 3 pre-existing pages as before the pass).
- Pre-existing stale receipts left unchanged (already BUILT-NOT-SIGNED before this pass; not re-signed here):
  - `budget-planner`: receipt 826b1aafdcb6 != old tools.json 24c162181e40
  - `compress-pdf`: receipt dd9f50692372 != old tools.json b19d14656b3b
  - `merge-pdf`: receipt d2df3f11d844 != old tools.json 20e7e8bfd98b

## Lead sign-off
- Lead review report: `reports/review/licence-header-pass-lead.md` (Claude Sonnet, read-only).

