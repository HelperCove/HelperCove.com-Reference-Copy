# Step 2 SECURITY / BLIND_AUDIT — Codex — 2027-01-01

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:summarize]+707; [SEC:history]+761 | Allowed inputs exceed safe integer totals: ten assets of 1e15 cents plus one asset of 1 cent produce 10000000000000000, losing the cent; net worth and history changes inherit this error. | Preserve exact cent arithmetic through aggregation, subtraction and formatting without reducing spec limits. | Open |
| S2-2 | Med | [SEC:sanitize-item]+833 | Import truncates a 61-character label to 60 and accepts it; spec requires dropping invalid items and limits labels to 60 characters. | Reject overlong labels before constructing the imported item. | Open |
| S2-3 | Med | [SEC:constants]+357 and other anchors; build report Tag table | Tag table contains annotation points but none of the 61 literal SEC anchors or complete block ranges; remaining validation, DOM, input and keyboard blocks cannot be fully reviewed under the mandated read scope. | Supply a complete SEC anchor/range table and repeat the blocked security checks. | Open |

Reviewed named blocks and targeted sink/anchor search: CSP has connect-src 'none'; no matched executable storage/network or prohibited HTML/evaluation sinks. Import constructs explicit fields; category totals use Map.
Node arithmetic check: 10 * 1e15 cents accumulated, then +1 cent => 10000000000000000; retained extra cent = 0. Label expression maps 61 characters to 60.
Full security/spec verification remains incomplete because of S2-3. No source fixes or browser checks performed.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — Round 1 — Codex — 2027-01-01

| ID | Severity | Where | Result | Required action | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:constants]+369; [SEC:validate-snapshot]+705; [SEC:parse-backup]+894 | New aggregate cap rejects five spec-valid assets of 1e15 cents each on save and import. | Preserve exact cents without reducing specified input limits. | Open |
| S2-2 | Med | [SEC:sanitize-item]+853-854 | 61-character label rejected; 60-character label accepted. | None. | Fixed |

Node executed the source blocks with valid-month/category helper stubs: save => ["Amount is too large."]; import => {"ok":false,"error":"The backup file has no valid monthly snapshots."}; labels 61/60 => null/accepted.
Scope: fixed security blocks only; S2-3 stays previously Accepted. No receipt-only fix was listed; no receipt validation run. No source changes.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — Round 2 — Codex — 2027-01-01

| ID | Severity | Where | Result | Status |
|---|---|---|---|---|
| S2-1 | Med | [SEC:summarize]+719; [SEC:format-money]+513; [SEC:to-big-cents]+534; [SEC:format-decimal]+549; [SEC:validate-snapshot]; [SEC:parse-backup]; [SEC:history] | BigInt preserves exact totals, net worth, changes and formatted output; aggregate cap removed. | Fixed |

Node assertions on extracted source blocks with actual helpers passed: ten 1e15 cents plus 1 cent => 10000000000000001 cents; display $100,000,000,000,000.01; decimal/CSV 100000000000000.01. Signed history change -9000000000000001 cents remains exact. Save/import round trip accepted. All 200 maximum-value items accepted and summed exactly; 201 rejected. Small currency formats, NaN fallback and 62.5/37.5 shares unchanged.
Scope: S2-1 security fix only. No source edits, browser checks or receipt-only validation; earlier S2-2 Fixed and S2-3 Accepted unchanged.
CLEAN
