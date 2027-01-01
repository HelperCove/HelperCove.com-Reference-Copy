# Step 2 SECURITY / BLIND_AUDIT — Codex — 2027-01-01
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:compute-pi]+415–417; [SEC:solve]+603–609 | Accepted rate 0.000000000000000001 makes 1+r equal 1: positive-loan P&I is Infinity and zero-loan P&I is NaN. Default inputs with this rate return ok:true, price $30,000 and NaN total. | Use a numerically stable annuity calculation near zero, handle zero principal, and reject non-finite derived results before success. Verify this rate approaches the zero-rate solution. | Open |
| S2-2 | Med | [SEC:round]+513; [SEC:format]+526–530 | Accepted finite down payment 1 followed by 307 zeros, with tax 0 and other defaults, yields ok:true but formats price as $Infinity.undefined: multiplying by 100 overflows. Values >=1e21 also reach exponential toFixed output. Spec explicitly allows down payments above 1e9. | Make cent rounding and currency formatting safe across accepted finite values; check derived arithmetic and avoid exponential-string splitting. Retain spec limits and half-up cents. | Open |
Static review: exact P0 CSP present; no network/storage/executable HTML sinks; clipboard gets generated plain text; fixed download filename; labels and keyboard handlers present; no prototype-key writes.
Node verification: worked cases 1–3 and full cases 6–8 match; both findings reproduced on extracted Zone 3. JSON serializes NaN/Infinity as null. Browser behavior remains UNVERIFIED.
Scope: all 21 SEC anchors match the build report inventory; regexes are simple, but text inputs have no explicit length cap. PMI >0.8 follows spec prose and worked examples despite its contradictory formula sign.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
| ID | Severity | Where | Recheck result | Required action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 / L3-1 | Med | [SEC:compute-pi]+418–422; [SEC:solve]+619 | Stable divisor and finite-result gate verified. Rate 0.000000000000000001 matches rate 0: price $660,596.03, total $2,800.00; zero principal pays 0. Worked cases 6–8 match. | None. | Fixed |
| S2-2 / L3-2 | Med | [SEC:constants]+340; [SEC:validate]+563–590 | Original 1e307 down/tax 0 overflow is blocked, but MONEY_MAX=1e12 invents a dollar ceiling absent from the source spec. With tax 0, down 1e12 succeeds ($1,000,000,446,167.57 price); down 1000000000001 is rejected. | Preserve spec-defined acceptance using safe rounding/formatting and derived finite checks, or obtain an explicit spec revision authorizing this cap. | Open |
Verification: Node assertions on extracted pure logic; no source edits, network requests or temporary files. Scope limited to the two fixed security findings. Step 6 has no ledger row; outstanding Q5 findings and receipt were not rechecked.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2027-01-01
| ID | Severity | Where | Recheck result | Status |
| :--- | :--- | :--- | :--- | :--- |
| S2-2 / L3-2 | Med | [SEC:round]+521–526; [SEC:format]+537–545; [SEC:validate]+570–604 | Dollar cap removed. Node accepts down 1e12+1 and 1e307 with tax 0; total $2,800.00 and plain grouped currency digits. Half-up examples 2.005 and 386845.465 pass; 1e21 formatting boundary and Number.MAX_VALUE do not produce Infinity/undefined/exponent text. | Fixed |
| Q5-1 | Med | [SEC:helpers]+388–391 | PMI note replaces downPct=25% without literal braces; own-property guard still ignores inherited unknown tokens. Node assertions pass. | Fixed |
Scope: changed security blocks only; Q5-2/body and Q5-3/FAQs require QA recheck. No source edits, network requests or temporary files. Prior S2-1 closure remains unchanged. Receipt-only validation does not apply.
CLEAN
