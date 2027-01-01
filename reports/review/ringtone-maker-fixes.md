# Ringtone Maker — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2027-01-01)

- L3-1 / S2-1 (Med/High, events-wire): added the "M4R (iPhone)" option (createElement + textContent) only when `canEncodeM4r()` is true; else the AAC note shows. Checked by code read (not run in a browser; needs MediaRecorder). Fixed.
- S2-2 (Med, encode-m4r): removed the default-format fallback; a MediaRecorder constructor throw now goes to `finish(new Error("setup"))` and then MSG.m4rFailed. Checked by code read (the outer try/catch covers it). Fixed.
- S2-3 (Med, fades): fade-in now `i/N`, fade-out `(N-i)/N` per the spec formula; JSDoc updated. The spec test 6 wording ("last sample of ramp equals source") conflicts with the formula; the formula is the source of truth, so the last ramp factor is (N-1)/N and full level comes on the next sample. Node run (44.1 kHz, all-ones mono, 0.25 s fades, N = 11025): first sample 0; last ramp sample 0.99990928 (= 11024/11025 in Float32); next sample 1; fade-out first 1, last 9.07e-5 (= 1/11025); zero fades unchanged (true); input buffer untouched (true); overlap case (10 Hz, 0.6+0.6 s) ramps never overlap. Fixed.
- L3-2 (Low): Accepted. Same-file re-pick after a failed load is rare; the user can choose another file or reload.
- L3-3 (Low): superseded by S2-3. The [DECISION] i/(N-1) is removed; the tag table in the build report (line ~433) is now stale, and the builder report is not edited.
- L3-4 (Low): Accepted. A drop while busy is ignored; busy lasts only during decode/encode and the buttons show it.
- Note: the temp script `rm-fadetest.js` in the system temp folder could not be deleted (delete blocked outside the repo); it is outside the repo.
- Shared changes needed: none.
