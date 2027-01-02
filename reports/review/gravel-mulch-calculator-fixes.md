# gravel-mulch-calculator — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet)

Node run on the changed Zone 3 (temp script outside the repo):

- S2-1 — Fixed. [SEC:compute] checks derived area, volumes, bags, costs, weight and bulk values for finiteness before success; new `MSG.errTooBig` shown under depth and bag yield. Direct area 1e308, depth 1200 → `ok:false`, "These numbers are too large to calculate…". Bag yield 0.(320 zeros)1 → `ok:false`, same message. Case 1 still 147 bags.
- S2-2 — Fixed. [SEC:presets] metric gravel preset and default use `0.5 * CONV.FT3_TO_L` (14.158423296). Default 10×20 ft, 3 in, 10%: Imperial 110 bags, metric (3.048 × 6.096 m, 7.62 cm) 110 bags.
- S2-3 — Fixed. [SEC:unit-convert] `convertValueForUnits` no longer rounds to 6 decimals; it uses 15 significant digits and plain-decimal text (no exponent, so parseNumber accepts it). 0.0000001 in → "0.000000254" cm (valid, estimate still ok:true); 10 ft → "3.048"; 3.048 m → "10".
- S2-4 / L3-1 — Fixed. Metric length, width and diameter messages now say 304,800 m. 304,801 m → "Bed length must be 304,800 m or less."; 304,800 m → accepted.
- L3-2 — Fixed. Metric bag max message says 28,316.8 L.
- L3-3 — Accepted. Direct area has no length cap in the spec; S2-1 now blocks overflow and the bag-count warning covers large areas. No code change.

Not run: browser check of the unit switch and preset chips (QA, Step 5). The temp script could not be deleted from the system temp folder (`gmc_t3.js`); it is outside the repo.

## Step 6 round 1 (Claude Sonnet, 2027-01-02)

Node run on the changed blocks (temp script outside the repo):

- S2-1 — Fixed. [SEC:compute] derived finite check now also covers bagCents, bulkCents and their difference. Bag price 1 followed by 305 zeros, bulk price 1 followed by 307 zeros, delivery 0 → ok:false (errors on depth and bagYield: too-large message). Area 1e308, depth 1200 → ok:false. Bag yield 0.(320 zeros)1 → ok:false. Default bed → ok:true, 110 bags.
- S2-3 — Fixed. [SEC:unit-convert] the fixed fraction-digit cutoff is gone; exponent text is expanded to plain decimal. 0.0000000000000000000001 in → "0.000000000000000000000254" cm; 0.0000001 in → "0.000000254"; 10 in → "25.4"; 3.048 m length → "10" ft.
