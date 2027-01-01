# home-affordability-calculator — Step 3 fixes (Claude Sonnet, DEPENDENT_REVIEW)

Security report merged: S2-1 = L3-1, S2-2 = L3-2 (same defects found blind in the lead report).

- L3-1 / S2-1 (Med) Fixed. [SEC:compute-pi] P&I now uses -expm1(-n*log1p(r)) as the divisor, with a loan/n fallback for a non-finite small-rate result; [SEC:solve] refuses any non-finite figure with MSG.noPayment. Node: rate 0.000000000000000001 -> price $660,596.03, total $2,800.00 (same as rate 0); rate 0.000001 -> $660,595.96; rate 0 -> $660,596.03. Cases unchanged: PI(300000,6,30)=1798.65, PI(200000,0,20)=833.33, case 6 price $386,845.47 total $2,800.00, case 7 $359,862.83 / $2,600.00, case 8 $468,093.50.
- L3-2 / S2-2 (Med) Fixed. [SEC:constants] MONEY_MAX = 1e12 and MSG.tooBig; [SEC:validate] caps income, debts, down payment, insurance and HOA. Node: down 1 followed by 307 zeros (tax 0) -> "Enter dollar amounts of $1,000,000,000,000 or less."; down 1e12 -> "No affordable payment at these inputs." (no $Infinity).
- L3-3 (Low) Accepted. input and change both recalculate; the 100-step search is cheap and the result is identical, so no change.
- Note: the spec allows "down payment > 1e9 unlikely fine"; the 1e12 cap keeps that range. No shared-file change needed. Browser checks remain UNVERIFIED.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1)

- S2-2 Fixed. Removed the invented MONEY_MAX 1e12 cap and MSG.tooBig. [SEC:round] returns values >= 1e13 unchanged; [SEC:format] uses BigInt for whole parts >= 1e21 so toFixed never gives exponent text. The solver's non-finite gate still refuses overflow. Node: down 1e12 tax 0 -> $1,000,000,446,167.57 total $2,800.00; down 1e12+1 -> $1,000,000,446,168.57 (accepted); down 1e307 tax 0 -> plain digits, no $Infinity, total $2,800.00; down 1e25 -> $10,000,000,000,000,000,905,969,664.00; income 1e300 -> $1,000,030,000.00; rate 1e-18 = rate 0 = $660,596.03; default $386,845.47; formatMoney(2.005) = $2.01, (386845.465) = $386,845.47.
- Q5-1 Fixed. [SEC:helpers] fillMsg regex now /\{([a-zA-Z]+)\}/g. Node: pmiNote renders "the loan is 75% of the price and the down payment is 25% of the price." with no literal {downPct}.
- Q5-2 Fixed. Added `<body class="hue-money">` directly after `</head>` (Zone 2).
- Q5-3 Fixed. Added four FAQ items (PMI effect, pre-approval, which debts count, privacy) to the "How the estimate works" prose.
- Note: temp script hac-r1.js is left in the system temp folder (delete needed approval). Browser checks remain UNVERIFIED.
