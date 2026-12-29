# trim-video — Step 3 fixes (Claude Sonnet, 2026-12-28)
Edited only src/trim-video.html. Verified by static re-read of the changed lines only; no browser run, no node --check, gate not run (Step 4).
- L3-1 / S2-2 (Med): Fixed. [SEC:export] re-checks `o.signal.aborted` after `finalizeBlob()`; [SEC:export-run] re-checks `abort.signal.aborted` before the result URL is made, so a cancel during finalize ends in MSG.CANCELED with no download.
- L3-2 / S2-1 (Med): Fixed. New LIMITS `MAX_CLIPS` 20 and `MAX_TOTAL_BYTES` 4 GB (unique sources) with `MSG.TOO_MANY`, checked per file in `addFiles`; `addBusy` flag stops overlapping drops; waveform decodes now run one at a time through `peakQueue` and stop for a clip that was removed. Per-file limits unchanged. Limit values are new and need Step 5 QA.
- L3-3 (Low): Fixed with the L3-2 change (removed clips are skipped by the peak queue).
- L3-4 (Low): Accepted. The Done text repeats the format switch, so nothing is lost.
- Note: ids, data-* hooks, shortcuts and existing limits unchanged. Anchors unchanged, so the build report tag table line numbers shift by about +10 after line 1185.
- Shared changes needed: none.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1) — Claude Sonnet, 2026-12-28
Edited only src/trim-video.html. Static re-read only; no browser run, no build, no gate.
- Q5-1 (Med): Fixed. [SEC:clip-ops] `splitSelectedAtPlayhead` now stops with MSG.TOO_MANY when `state.clips.length >= LIMITS.MAX_CLIPS`, before any mutation. Covers L3-2 / S2-1.
- Q5-2 (Low): Fixed. [SEC:waveform] `ensurePeaks` re-checks `state.clips.includes(clip)` before the ready write and in the catch before the error write; a removed clip deletes its cache entry instead. Covers L3-3.
- Q5-3 (Med): Fixed. CSS `.wave-note` uses var(--ink)/var(--bg) (no rgba tint); `.clip-item.selected` uses outline in var(--hue) instead of inset box-shadow; `WAVE_COLORS` literals replaced by `waveColors()` reading --bg/--line/--hue/--muted/--ink at draw time. Needs Step 7 visual check in both themes (bar color is --hue on --bg).
- Residual Q5-4: manifest hash (manifests/tools.json) differs from dist/trim-video.html and cannot close by a page edit; it needs the authorized build/stamp gate run, and src has now changed again so dist must be rebuilt; owner decision needed

## Step 6 FIXER / DEPENDENT_REVIEW (round 2) — Claude Sonnet, 2026-12-28
No source edit. No build, no gate.
Residual Q5-4: dist/trim-video.html SHA-256 2f8cf146... differs from manifest/receipt f0138d75...; it cannot close by a page edit and needs the authorized build/stamp/sync gate run; owner decision needed
