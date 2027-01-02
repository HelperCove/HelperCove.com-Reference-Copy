# certificate-maker — Step 3 fixes (batch-40, FIXER / DEPENDENT_REVIEW, Claude Sonnet 5.5, 2027-01-01)

Security report (S2): CLEAN, no findings to merge. Build report tag table: correct (lists risk tags only; SEC anchors 29 confirmed by Grep).

- L3-1 (Med) Fixed: `[SEC:signature-pad]` stroke is now fixed `#111111` (was `--ink`, white in dark theme); `#sig-pad` and `.pad-wrap` background fixed `#ffffff` so the stroke shows in both themes. How known: code read; the dark theme sets `--ink:#ffffff`. Not run in a browser (no Node check possible for canvas colour).
- L3-2 (Med) Fixed: `exportPdf`, `exportPng`, `exportBatch` take `snap = normalizeState(model)` at start and use it for pages, pt size, scale, stamp and file name. Node check (Zone 3 extracted, model edited after the snapshot to Letter / 2020-01-01 / "X"): `exportName(snap,'pdf')` = `helpercove-certificate-ada-lovelace-20261231.pdf`; `pdfPoints(snap)` = `{"w":841.89,"h":595.28}`; `parseBatch(snap.batchText).names` = `["Ada","Grace"]`; `exportName(snap,'zip',{batch:true})` = `helpercove-certificate-batch-20261231.zip`. Main script parses (new Function): ok.
- L3-3 (Low) Fixed: `MSG.statusSigAdded` and `MSG.statusLogoAdded` added; `onImagePick` uses them. Node: both print `Signature added.` / `Logo added.`.
- L3-4 (Low) Accepted: a no-movement click stores a blank pad PNG; invisible, cleared by Remove signature.
- L3-5 (Low) Accepted: `Date.UTC` year 0-99 quirk has no user path (date input years start at 1000+; typed 4-digit years below 100 are not offered).
