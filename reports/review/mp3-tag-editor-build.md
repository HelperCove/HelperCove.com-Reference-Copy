# MP3 Tag Editor — Step 1 build report (Freebuff)

- File: `src/mp3-tag-editor.html` — 1,404 lines, 66,693 bytes raw / 20,788 bytes gzip.
- Zones: Zone 1 receipt Y (SHA `PENDING_STAMP`), Zone 2 CSS + Markup Y, Zone 3 pure logic Y, Zone 4 controller Y.
- Functions: 46. Anchors: 37 unique `[SEC:]` anchors. CSP: exact P0 meta line from `src/template-master.html`. No library, no network, no storage.
- Built: file picker + drop zone, 9 fields with limits, cover status line, notices (no ID3v2, ID3v1 values, no MPEG frame), Strip ID3v1 checkbox, Save MP3 (new Blob, `<base> (tagged).mp3`, size in KB), download link, Reset, 192-name genre datalist, theme toggle, `file://` mode.

## Tag table

| Line | Tag | Note |
| :--- | :--- | :--- |
| 280 | LIMIT | 100 MB input cap (`MAX_FILE_BYTES`) |
| 284 | LIMIT | 4 KB frame-sync scan |
| 289 | LIMIT | 4096 frames per tag (`MAX_FRAMES`) |
| 291 | LIMIT | field character caps (200/200/200/200/60/4/7/7/500) |
| 485 | ASSUME | encoding 1 without BOM is read as little-endian |
| 616 | SECURITY | untrusted tag bytes; bounds checked before every read |
| 634 | DECISION | only ID3v2.3/v2.4 parsed; other versions show an error |
| 639 | ASSUME | tag-level unsync flag covers the whole tag body |
| 651 | ASSUME | non-ID junk after frames means padding / end of frames |
| 658 | ASSUME | v2.4 per-frame unsync flag is stripped |
| 659 | ASSUME | v2.4 data length indicator (4 bytes) is skipped |
| 672 | DECISION | first managed frame wins; duplicate managed frames collapse to one |
| 797 | DECISION | unmanaged frames copied with original flags and payload (per spec) |
| 835 | PERF | one output copy of the audio, at most 100 MB |
| 1132 | ASSUME | invalid ID3v1 year is not shown in the form |
| 1153 | SECURITY | size/type check before reading; file stays local |
| 1176 | SECURITY | new Blob download; original file never written |

No `[TODO-REVIEW]` left open.

## Built vs spec

- Reads ID3v2.3/ID3v2.4 (encodings 0-3, extended header, unsync, footer size), ID3v1 fallback for empty fields, cover presence/size from APIC, MPEG frame-sync check with warning only.
- Writes one ID3v2.4 tag (UTF-8 text, COMM `eng` + empty description, unsync off); unmanaged frames kept in order, managed frames keep position, cleared fields omitted, new frames appended, audio range copied unchanged; strip option drops the final 128-byte ID3v1 block.
- Not built: cover add/remove (spec: read-only), ID3v2.2 tags (error message instead).
- Two extra messages beyond the spec list: unsupported tag version, empty file.

## Self-check

- `node --check` on the extracted script: pass.
- Node smoke test on extracted Zone 3 with synthetic fixtures: 61/61 pass. Covers spec cases 1-10 (v2.3 edit + APIC/audio byte identity, ID3v1-only, no tag, UTF-16LE "Café", Track/Year validation, extended header, text file rejected, 100 MB constant, unsync flag, cleared TIT2), plus comment round trip, syncsafe, cover line, saved name.
- Grep: no `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, `localStorage`, `sessionStorage`, network calls.
- Not run: browser test. Rendering, 320/768/1280 px layout, contrast, keyboard flow and Blob download are UNVERIFIED.

## Notes for review

- [DECISION] A tag with a version other than 2.3/2.4 shows "This ID3v2 tag version is not supported (only v2.3 and v2.4)." and Save stays off. No spec case covers v2.2; preserving it byte-for-byte was not possible without parsing.
- [ASSUME] v2.4 per-frame unsync + data length indicator are handled with the tag-level de-unsync rule; check with real v2.4 files that use frame flags.
