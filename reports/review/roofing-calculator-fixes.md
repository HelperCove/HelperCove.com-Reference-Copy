# roofing-calculator — Step 3 fixes (Claude Sonnet)
- L3-1 / S2-1: added resultIsFinite() ([SEC:compute] area), MSG.TOO_LARGE ([SEC:messages]), check in runCalculate ([SEC:run]). Node results on the page Zone 3: default = ok, 50 bundles; price 38 = cost 1900; length=width=1e308 = TOO_LARGE; price 1e308 = TOO_LARGE. Fixed.
- L3-2: build report CSP line says L32, page has L25. Report not edited. Accepted.
