# csv-to-json Step 3 fixes (Claude Sonnet)

Node run on the changed Zone 3 code (temp script outside the repo):
- L3-1 / S2-2: `a;b|c\n1;2|3` -> `,` (tie); `a;b\n1;2` -> `;`; `a\tb;c\n1\t2` -> tab; `abc` -> `,`. Fixed.
- L3-2 / S2-1: `extra_1,b\nx,y,z` -> `[{"extra_1":"x","b":"y","extra_2":"z"}]`, no cell lost. Test 7 unchanged (`extra_1` = `"4"`). Fixed.
- L3-3 / S2-4: 50,000 equal headers -> 28 ms; `a,a,a_2,a` -> `a,a_2,a_2_2,a_3`; test 6 keys `a`, `column_2`, `a_2`. Fixed.
- L3-4 / S2-3: `a\r"x\ry"\r"unterminated` -> `Line 4: unterminated quoted field`; test 9 still `Line 2`. Fixed.
Source edits only in `src/csv-to-json.html` blocks detect-delimiter, parse-csv, headers, convert. Browser checks not run.
