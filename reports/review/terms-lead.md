# Lead review — terms (Step 3 REVIEWER, BLIND_AUDIT)
Date: 2026-12-27. Blocks read: lines 20-27, 74-176 of src/terms.html. Tag table matches the 6 [SEC:] anchors (lines 87, 117, 124, 128, 134, 150) and h1 line 82.

Checks: CSP meta present (P0 shape, connect-src 'none'); one H1; skip link and #main exist; theme IIFE uses textContent only; no storage, no network calls; licence line exact; contact is hello@helpercove.com only; finance/insurance/tax wording present; no rivals, prices, ads wording, or AI-model claim; "Last updated: 2026-12-27" at lines 88 and 142; footer has 5 site links and 2 closed details; internal links (index, about, privacy, contact, terms, status) all exist in src/; external links are https or mailto with rel="noopener noreferrer".

Findings
| ID | Sev | Anchor / line | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Low | [SEC:licence] line 119 | Says "The licence text and trademark rules are in the public source repositories", but the build notes say the repos are private until launch. Claim is not true today. | Remove that sentence (same as S2-1, Med). | Fixed |
| L3-2 | Low | CSP meta line 25 | Build tag table says CSP is at line 24; actual line is 25. | Builder report must not be edited; recorded only. | Accepted |
| L3-3 | Low | [SEC:site-links] lines 143-144 | Footer details say "no ads" (brief: do not mention ads). Same as S2-2. | Removed the wording. | Fixed |

No High or Med findings.
