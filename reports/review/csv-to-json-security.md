# Step 2 SECURITY / BLIND_AUDIT — Codex
Static review of CSP, local APIs, text sinks, parser, inference, limits and spec adherence; no browser run.
CSP matches the stated P0 policy; no network/storage or executable user-data sink found. Prototype keys use own data properties.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:convert]+548-550 | Extra keys overwrite header keys: `extra_1,b\nx,y,z` returns `[{"extra_1":"z","b":"y"}]`, losing `x`. | Reserve header keys when generating extra keys; preserve every cell with unique keys. | Open |
| S2-2 | Med | [SEC:detect-delimiter]+350-353 | A highest-count tie between semicolon and pipe selects semicolon; `a;b\u007cc\n1;2\u007c3` reports Semicolon, whereas the spec requires comma on ties. | Count all highest-scoring candidates and return comma whenever tied. | Open |
| S2-3 | Low | [SEC:parse-csv]+392 | CR-only newlines inside quoted fields do not increment the physical line count; `a\r"x\ry"\r"unterminated` reports Line 3 instead of Line 4. | Count CR and LF inside quotes, counting CRLF once. | Open |
| S2-4 | Med | [SEC:headers]+460-463 | Each repeated header restarts suffix searching at 2, causing quadratic work on untrusted wide headers within the input cap; row/output limits do not bound this work. | Track the next suffix per base name while retaining global collision checks. | Open |
Verification: Node executed the first three concrete examples against Zone 3; results matched the problems above. S2-4 established by loop inspection; no stress test run.
Fixes: none. Browser clipboard/download and rendering remain UNVERIFIED.
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
Scoped to S2-1 through S2-4 and the four changed security blocks; source unchanged.
| Finding | Recheck evidence | Status |
| :--- | :--- | :--- |
| S2-1 / L3-2 | Node: original collision preserves x/y/z; multiple reserved names and ragged rows pass. [SEC:convert]+549-565 | Fixed |
| S2-2 / L3-1 | Node: six delimiter tie/winner/default assertions pass. [SEC:detect-delimiter]+350-357 | Fixed |
| S2-3 / L3-4 | Node: CR/LF/CRLF quoted newlines report Line 4; original unterminated field reports Line 2. [SEC:parse-csv]+397 | Fixed |
| S2-4 / L3-3 | Advancing suffix counter confirmed statically; five header assertions pass, including collisions, prototype names and 128 duplicates. [SEC:headers]+462-472 | Fixed |
18 assertions passed on the current engine. No browser or stress test; unrelated rubric categories not re-run. Fixes: none.
CLEAN
