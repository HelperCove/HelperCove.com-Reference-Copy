# cooking-converter source diff (r1)
Only src/cooking-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/cooking-converter.html
+++ after/src/cooking-converter.html
@@ -168,5 +168,5 @@
             <div class="full">
               <label for="amount">Amount</label>
-              <input id="amount" type="text" inputmode="decimal" value="1" autocomplete="off" spellcheck="false" maxlength="80">
+              <input id="amount" type="text" inputmode="decimal" value="1" autocomplete="off" spellcheck="false">
             </div>
             <div>
@@ -184,5 +184,5 @@
             <div class="full" id="density-row" hidden>
               <label for="density">Grams per US cup</label>
-              <input id="density" type="text" inputmode="decimal" value="125" autocomplete="off" spellcheck="false" maxlength="80">
+              <input id="density" type="text" inputmode="decimal" value="125" autocomplete="off" spellcheck="false">
               <p class="note">Ingredient weights are approximate. Do not use for medical, dietary, allergen or sodium-restricted dosing; check the product label.</p>
             </div>
@@ -341,5 +341,5 @@
     const OZ_G = 28.349523125;
     const LB_G = 453.59237;
-    // [LIMIT] Max characters accepted in the amount box and the density box (the spec names 80 for the amount; the density box uses the same limit).
+    // [LIMIT] Max characters accepted in the amount box (the spec names 80 for the amount; the density box has no length limit).
     const MAX_AMOUNT_CHARS = 80;
     // [LIMIT] Auto precision shows 10 significant digits; fixed precision allows 0 to 10 decimal places.
@@ -484,7 +484,7 @@
     /**
      * Parse the grams-per-US-cup density box.
-     * @param {string} raw - text from the density box (up to MAX_AMOUNT_CHARS characters).
+     * @param {string} raw - text from the density box (any length).
      * @returns {{ok:boolean,value?:number,error?:string}} Returns {ok:false,error} on bad input (never throws, never NaN).
-     * EDGE: blank, zero, negative, non-numeric, non-finite, too long.
+     * EDGE: blank, zero, negative, non-numeric, non-finite.
      * WHY: density must stay a positive finite number; the two density messages differ by cause.
      */
@@ -493,5 +493,4 @@
       const text = raw.trim();
       if (!text) return { ok: false, error: MSG.densityZero };
-      if (text.length > MAX_AMOUNT_CHARS) return { ok: false, error: MSG.densityNaN };
       const num = /^[+-]?([0-9]+(\.[0-9]*)?|\.[0-9]+)([eE][+-]?[0-9]+)?$/.exec(text);
       if (!num) return { ok: false, error: MSG.densityNaN };
```
