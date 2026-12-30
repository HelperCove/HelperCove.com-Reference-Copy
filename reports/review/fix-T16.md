# T16 - Shared ZIP validation (HC-027, HC-028, HC-035, AUD-11)

Reproduced: yes.

## Problem and before evidence

Before editing, the new focused checks produced:

```text
FAIL T16 writer rejects duplicate and normalized duplicate names: Missing expected rejection.
FAIL T16 filename UTF-8 limits and malformed surrogate: Missing expected rejection.
FAIL T16 reader and writer reject unsafe paths: Missing expected rejection.
FAIL T16 STORE and default work without CompressionStream:
  This browser has no built-in DEFLATE compression.
FAIL T16 external duplicate/path/local-name/invalid UTF-8 archives rejected:
  Missing expected rejection.
```

These failures can be rerun with `node scripts/test_T15_T19.cjs --baseline`; this reads the original HEAD files without switching branches or reverting edits. The baseline also reproduces a runtime whose CompressionStream exists but refuses `deflate-raw` (`unsupported format`).

## Change

The reader and writer now use one canonical slash-separated path validation. They reject duplicate names, canonical aliases (backslash versus slash, file versus directory spelling), absolute/drive/UNC paths, dot and parent-directory path components, empty path components, control characters and NUL. The writer checks the UTF-8 byte length against 65,535 and rejects unpaired surrogates rather than replacing them. The reader uses fatal UTF-8 decoding; non-ASCII legacy names without the UTF-8 flag are explicitly unsupported rather than guessed.

Reader local headers must match central directory names, flags, method and, when no data descriptor is in use, CRC/sizes. Directory entries are included in duplicate validation. Existing byte, entry, inflate and CRC limits remain.

STORE no longer requires CompressionStream. Default writing also falls back to STORE if the API is missing or its constructor does not support raw DEFLATE. Other compressor failures still propagate. Supported DEFLATE still compresses and round-trips.

## After evidence and tests

```text
OK T16 writer rejects duplicate and normalized duplicate names
OK T16 filename UTF-8 limits and malformed surrogate
OK T16 reader and writer reject unsafe paths
OK T16 STORE and default work without CompressionStream
Python zipfile: UTF-8/DEFLATE content verified
OK T16 DEFLATE supported and unsupported-format fallback; independent Python ZIP reader
OK T16 external duplicate/path/local-name/invalid UTF-8 archives rejected
compress-image: ZIP exported without compressor: photo.webp
image-format-converter: ZIP exported without compressor: photo-converted.webp
word-to-pdf DOCX -> PDF: 868 bytes, extracted: Office ZIP regression text
duplicate DOCX rejected: Could not read this .docx file. It may be damaged or incomplete.
```

The 65,535-byte name boundary round-trips; 65,536-byte ASCII and multibyte UTF-8 overflow and malformed surrogate names reject. External archives are constructed by patching both header names (or only the central name), so reader checks do not rely solely on the new writer rejecting invalid inputs. Python's independent ZIP reader verifies the valid UTF-8/DEFLATE archive.

Consumer search: `Get-ChildItem src -Filter *.html | Select-String '@include _shared/zip.js'` found exactly `compress-image`, `image-format-converter`, and `word-to-pdf`. Of those, the Office consumer is `word-to-pdf`. Retested a real generated DOCX through its browser upload and PDF download, then extracted its expected text with HCPdf. Duplicate DOCX entries produce the page's existing damaged-file error. Both image consumers exported readable ZIPs with CompressionStream explicitly absent. `pdf-to-word` does not include this shared ZIP engine; it is also covered by the requested final content suite.

All three consuming pages are rebuilt by the requested full build; their source pages need no edits. Final build results appear below.

## Files changed

- `src/_shared/zip.js`
- `scripts/test_T15_T19.cjs`
- `reports/review/fix-T16.md`

No receipt or audit status was changed by hand.

## Final rebuild and gate

Ran the requested sequence once, in order. All exited 0: deploy-gate regression tests (4/4), status generation (138 tools), full build, build verification (154 pages and all hashes/sizes/models/licences match), and offline/content Playwright suites (337 tests succeeded, 1.9 minutes). Focused suite: 18/18 checks succeeded.

Confirmed rebuilt shared-engine consumers in build output:

```text
compress-image          P2 raw=124442B sha=b0b1c7c16d3e...
image-format-converter  P0 raw=105586B sha=a0a7c227d4a4...
word-to-pdf             P0 raw=440925B sha=1afbfac452d3...
```

The full build also rebuilt the other Office pages, including `pdf-to-word`, `excel-to-pdf`, and `powerpoint-to-pdf`; these do not include this shared ZIP engine. Final content tests exercised PDF-to-Word output. Generated Reference changes: `src/status.html` and `manifests/tools.json`. Download-Copy output was generated exclusively by the builder. No source consumer, receipt JSON or audit status file was edited, and nothing was committed or pushed.
