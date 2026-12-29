# energy-converter source diff (step3)
Only src/energy-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/energy-converter.html
+++ after/src/energy-converter.html
@@ -379,5 +379,5 @@
      * @param {string} raw - user text such as "1", "3.6" or "1.602e-19".
      * @returns {{ok:boolean,value?:number,error?:string}} {ok:false,error} on bad input (never throws, never NaN).
-     * EDGE: non-string, empty, spaces only, longer than MAX_INPUT_CHARS, malformed, Infinity and NaN fail; -0 becomes 0.
+     * EDGE: non-string, empty, spaces only, longer than MAX_INPUT_CHARS, malformed, Infinity and NaN fail; a non-zero mantissa that rounds to 0 (e.g. 1e-999) fails as underflow; -0 becomes 0.
      * WHY: [SECURITY] strict decimal regex plus Number() rejects hex, octal, commas and other loose syntax.
      */
@@ -390,4 +390,5 @@
       var n = Number(text);
       if (!Number.isFinite(n)) return { ok: false, error: MSG.nonfinite };
+      if (n === 0 && /[1-9]/.test(text.split(/e/i)[0])) return { ok: false, error: MSG.underflow };
       return { ok: true, value: n === 0 ? 0 : n };
     }
@@ -490,5 +491,5 @@
      * @param {string} toId - target unit id (key in UNIT_MAP).
      * @returns {number} Converted value, or NaN for an unknown unit id.
-     * EDGE: same unit returns the value; -0/0 return 0; huge values try divide-first to avoid a false overflow.
+     * EDGE: same unit returns the value; -0/0 return 0; huge values, and tiny values whose joule product is zero or subnormal, use divide-first to avoid a false overflow or underflow.
      * WHY: value × fromJoules ÷ toJoules; the retry keeps 1e300 MWh -> kWh finite.
      */
@@ -499,5 +500,5 @@
       if (fromId === toId) return value === 0 ? 0 : value;
       var base = value * from.joules;
-      if (Number.isFinite(base)) {
+      if (Number.isFinite(base) && (value === 0 || Math.abs(base) >= 2.2250738585072014e-308)) {
         var r = base / to.joules;
         if (Number.isFinite(r) || base === 0) return r;
```
