# Fixes — label-maker (batch-38, Step 3 FIXER / DEPENDENT_REVIEW)

Claude Sonnet 5.5, 2027-01-01. Source edited: `src/label-maker.html` only. Line numbers in the build report tag table shift by about +40 after these edits (new constants, `round3`, longer `detectDelimiter`, two size checks). No shared file needs a change. The build report was not edited.

| ID | What changed | How I know | Status |
|---|---|---|---|
| S2-1 | New `round3`; `normalizeSettings` rounds `labelW`/`labelH` to 3 decimals (was 2). Label width/height inputs use `step="0.001"`. | Node: return preset `labelH` = 66.675 (was 66.68); `geometry` gridH for 2 rows = 136.35; `autoGrid` A4 return = 6 x 4. | Fixed |
| S2-2 | `detectDelimiter` counts `,` `;` tab only outside quoted fields, over the whole first logical record (multiline quoted header), with `""` escapes. | Node: `"a,b,c";d` gives `;`; `"a"",x,y";d` gives `;`; multiline `"a\nb,c,d";e` gives `;`; plain `a;b`, tab and `a,b` still give `;`, tab, `,`. Parse of `"Name, Full";City` gives headers `Name, Full`, `City`. | Fixed |
| S2-3 | Removed the invented cap of 100: `MAX_CSV_COLUMN_INDEX` (= `MAX_CSV_CHARS`) used in `serializeProject`, `parseProject` and `onCsvMapChange`. Out-of-range indexes are still ignored by `csvToLabels`. | Node: 150-column CSV, map [149,120,-1,101] gives `c149`, `c120`, blank, `c101`; project round trip keeps [149,120,-1,101]. | Fixed |
| S2-4 | Named limits `MAX_CSV_FILE_BYTES` (800,000) and `MAX_PROJECT_FILE_BYTES` (4,194,304) with messages `csvFileBig` / `projectFileBig`; `onCsvFile` and `doLoadProject` check `file.size` before `file.text()`. | Node: constants and messages present; worst-case project JSON without a logo is 306,997 chars, far under 4 MB; a 1.5 MB logo as base64 (about 2 MB) still fits. Browser file-picker path not run (static check of the new `if` guards). `new Function` syntax check of both page scripts: OK. | Fixed |
| L3-1 | Category band link says Writing and text; spec hub is file-and-text. Cannot verify the hub pages from this step. | Not a source defect I can confirm. | Accepted: lead confirms the hub at Step 9 |
| L3-2 | PDF text for round labels is not clipped to the circle. | Existing `[DECISION]`; text stays inside the 16% inset box. | Accepted |

Note for Step 4: the build report tag table line numbers are now stale by about +40 from line 311 on; refresh from the receipt, not from the build report. Temp scripts `lm_probe.js` and `lm_fix.js` in the user Temp folder could not be deleted from this session (outside the allowed folders); they hold no repo data.
