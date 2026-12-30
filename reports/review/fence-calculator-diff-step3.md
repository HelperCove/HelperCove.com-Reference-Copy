# fence-calculator source diff (step3)
Only src/fence-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/fence-calculator.html
+++ after/src/fence-calculator.html
@@ -261,5 +261,4 @@
     /* Bounds, defaults and messages. Length facts: 1 ft = 0.3048 m (exact). */
     var EPS = 1e-9;              // float guard so an exact multiple of the spacing does not add a bay
-    var MAX_DIGITS = 12;         // [LIMIT] max digits in one typed number
     // [DECISION] Inputs are plain text boxes with inputmode; commas, spaces and exponents are rejected so a value is never guessed.
     // [LIMIT] rails per section: 1–4; concrete bags per post: 0–10; length, height and spacing bounds live in UNITS.
@@ -277,5 +276,4 @@
     var MSG = {
       needNumber: "Enter {label} as a number.",
-      tooLong: "{label} is too large. Use 12 digits or fewer.",
       range: "{label} must be between {min} and {max} {unit}.",
       whole: "Enter {label} as a whole number between {min} and {max}.",
@@ -334,5 +332,5 @@
      * @param {{label:string, min:(number|undefined), max:(number|undefined), unit:(string|undefined), optional:boolean, nonNegative:boolean}} spec - field rules.
      * @returns {{ok:boolean, value:(number|null), error:(string|undefined)}} ok true with value null when an optional field is blank; ok false with error text otherwise.
-     * EDGE: blank on an optional field gives {ok:true,value:null}; blank on a required field, letters, commas, exponents, more than 12 digits and Infinity are errors; a negative value on a nonNegative field gives the negative error.
+     * EDGE: blank on an optional field gives {ok:true,value:null}; blank on a required field, letters, commas, exponents and Infinity (very long digit strings) are errors; a negative value on a nonNegative field gives the negative error.
      * WHY: a strict digit pattern stops Number("") being read as 0 and avoids locale surprises.
      */
@@ -344,5 +342,4 @@
       }
       if (!/^-?\d+(\.\d+)?$/.test(t)) return { ok: false, error: fmt(MSG.needNumber, { label: spec.label }) };
-      if (t.replace(/[-.]/g, "").length > MAX_DIGITS) return { ok: false, error: fmt(MSG.tooLong, { label: spec.label }) };
       var v = Number(t);
       if (!isFinite(v)) return { ok: false, error: fmt(MSG.needNumber, { label: spec.label }) };
@@ -367,5 +364,5 @@
     function parseWhole(raw, label, min, max) {
       var t = String(raw == null ? "" : raw).trim();
-      if (!/^-?\d+$/.test(t) || t.replace("-", "").length > MAX_DIGITS) return { ok: false, error: fmt(MSG.whole, { label: label, min: min, max: max }) };
+      if (!/^-?\d+$/.test(t)) return { ok: false, error: fmt(MSG.whole, { label: label, min: min, max: max }) };
       var v = Number(t);
       if (!isFinite(v) || v < min || v > max) return { ok: false, error: fmt(MSG.whole, { label: label, min: min, max: max }) };
@@ -391,9 +388,9 @@
      * @param {number} v - value to round, >= 0.
      * @returns {number} rounded value.
-     * EDGE: float noise just under a half step (1.005) rounds up; tiny EPS above 0 keeps 0.005 lines stable.
-     * WHY: the spec asks for display rounding half-up to 2 decimal places (Math.round on (v + EPS) × 100).
+     * EDGE: float noise on an exact half step (1.005 × 100 = 100.49999999999999) rounds up; a value truly below the half step (1.004999999) rounds down.
+     * WHY: the spec asks for display rounding half-up to 2 decimal places; 12 significant digits remove float noise without moving real values across the boundary.
      */
     function round2(v) {
-      return Math.round((v + EPS) * 100) / 100;
+      return Math.round(Number((v * 100).toPrecision(12))) / 100;
     }
 
@@ -478,4 +475,6 @@
       var pRail = parseDecimal(raw.priceRail, { label: MSG.labPriceRail, optional: true, nonNegative: true });
       if (!pRail.ok) errors.priceRail = pRail.error;
+      if (Object.keys(errors).length === 0 && pPost.value !== null && !isFinite(pPost.value * 10001 * BAGS_MAX)) errors.pricePost = fmt(MSG.needNumber, { label: MSG.labPricePost });
+      if (Object.keys(errors).length === 0 && pRail.value !== null && !isFinite(pRail.value * 10001 * 4 * RAILS_MAX)) errors.priceRail = fmt(MSG.needNumber, { label: MSG.labPriceRail });
       if (Object.keys(errors).length > 0) return { ok: false, errors: errors };
 
```
