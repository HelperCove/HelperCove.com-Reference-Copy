# Fixes — json-to-csv (Step 3, Claude Sonnet)
S2-1 / L3-2: flattenRow `out` and wrap use Object.create(null). Node: `[{"__proto__":7}]` gives "__proto__\r\n7"; flatten off with object value gives a quoted JSON cell; flatten on gives header `__proto__.a`. Fixed.
S2-2 / L3-3: addLine tracks UTF-8 bytes per record (+2 per CRLF) and stops at MAX_OUTPUT. Node: 6000 one-key rows give `Output is over 20 MB.`; 4000 rows stay ok. Spec cases 1, 5-10 re-run, output unchanged. Fixed.
S2-3 / L3-1: loadFile reject, size and read-error paths call renderInvalid; scheduleConvert clears state.csv and disables Copy/Download. DOM path not run in Node; Step 5 QA to confirm in a browser. Fixed.
Note: temp test file `j2c_t.js` remains in the system temp folder (outside the repo); delete was not permitted.
