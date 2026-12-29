# video-compressor — Step 3 fixes (Claude Sonnet, 2026-12-28)
S2-1 | [SEC:export] ~1590 | Added isAborted() after muxToBlob and before the done report. Known by static control-flow trace; not run. | Fixed
L3-1 | [SEC:file-load] addFile | Early return with MSG.keepOpen while state.exporting, and a second check after loadSource. Static trace; not run. | Fixed
L3-2 | [SEC:file-load] addFile | Old lastResultUrl revoked and cleared when a new file loads. Static trace; not run. | Fixed
L3-3 | [SEC:events-wire] ~2205 | No change. A page-level drop handler is new behaviour; beforeunload already asks when a file is loaded. | Accepted
Build report tag table: anchors correct (34 of 34); line numbers after 1590 are now 1 line later and after addFile 6 lines later.
