# study-timetable — security audit (Step 2, Antigravity (Gemini) fallback)

- **Page:** `src/study-timetable.html` (P0 CSP exact at L27: `connect-src 'none'`; 0 network/storage/HTML/eval sinks outside unmodified `pdf-lib` 1.17.1 vendor block L418–433; all 26 `[SEC:]` anchors match build report).
- **Scope:** `[SEC:constants]`, `[SEC:date-helpers]`, `[SEC:time-helpers]`, `[SEC:subject-validation]`, `[SEC:settings-validation]`, `[SEC:scheduler]`, `[SEC:session-edit]`, `[SEC:json-backup]`, `[SEC:pdf-build]`, `[SEC:export-files]`.

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | `[SEC:json-backup]` L1375–1409 | Plain `{}` maps (`usedNames`, `seenIds`, `counts`, `mins`) and unvalidated `sub.id` allow prototype key collisions (e.g. `name: "toString"` rejected; `id: "__proto__"`/`"constructor"` corrupts `counts`/`order` lookups in `importJson` and `generate` L1056/1073/1076). | Use `Object.create(null)` or `Set`/`Map` for lookup maps and accept imported IDs only matching `/^[a-z]+\d+$/` (else regenerate). | Open |
| S2-2 | Low | `[SEC:json-backup]` L1360–1371 | `importJson` passes all raw settings into all-or-nothing `setSettings`, so one invalid field discards all valid settings instead of falling back field by field per spec. | Validate/clamp each `rawSet` field individually to defaults before calling `setSettings`. | Open |
| S2-3 | Low | `[SEC:export-files]` L2128–2132, `[SEC:json-backup]` L1392 | `loadJsonFile` reads `file.text()` with no size limit and `importJson` has no session-count cap, allowing a huge JSON file to freeze the tab. | Add named `LIMITS.MAX_IMPORT_BYTES` check before `file.text()` and `LIMITS.MAX_SESSIONS` cap in `importJson`. | Open |

Verdict: FAIL 3

## Step 7 Recheck (Round 1, Antigravity (Gemini) fallback, 2027-01-01)
- Reviewed `reports/review/study-timetable-diff-step3.md` and `reports/review/study-timetable-fixes.md`.
- S2-1 Fixed: `Object.create(null)` maps and strict `/^[a-z]+\d{1,9}$/` ID check eliminate prototype key collisions.
- S2-2 Fixed: `importJson` applies each setting individually so valid fields are kept and bad fields fall back to defaults.
- S2-3 Fixed: `LIMITS.MAX_IMPORT_BYTES` (5 MB) checked before `file.text()` and `LIMITS.MAX_SESSIONS` (20,000) enforced in `importJson`.
- CSP P0 meta unchanged; no new sinks introduced.

CLEAN
