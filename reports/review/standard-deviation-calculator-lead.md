# standard-deviation-calculator — lead review (batch-41 Step 3, Claude Sonnet, BLIND_AUDIT)

Read: spec, build report, Zone 2 markup (L124-215), Zone 3 logic (L218-425). Security report not opened before this was written. All 16 [SEC:] anchors match the tag table (Grep count 16).

Checked OK: P0 CSP exact; title and meta description match the spec; inputs/default/hint; strict regex and limits; two-pass stats (algebraically equal to spec); fmt rounding (+1e-9, trim, -0); n=1 and n=0 handling; MSG object; textContent only (no sinks seen in Zone 3); Design B shell order, band, .keep, footer with ledger link and 2 closed details.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:format] `formatValue` L356, [SEC:formula] L384-385 | Formula operands go through `fmt(x, 6)`, so input `0.0000001, 0.0000002` is shown as `(0 + 0) / 2`, and the mean inside each `(x − μ)²` term is cut to 4 dp, which makes the written steps not add up (e.g. mean 1/3 shown 0.3333). The spec wants the user's numbers substituted. | Format operands with a separate helper that keeps up to 10 significant digits (not the 6 dp display rule); use it for the mean inside the deviation terms too. Result rows keep the spec rounding. | Open |
| L3-2 | Med | Zone 2 prose L178-192 | The spec's 3 FAQs (population vs sample, how to enter data, what SD tells you, plus "runs in the browser") are missing from the page. | Add an FAQ block with the 3 spec questions and answers inside the prose block, text only. | Open |

Low: none. Notes: sums >= 1e21 keep exponent text (accepted by builder, extreme input only).
