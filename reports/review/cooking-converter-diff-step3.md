# cooking-converter source diff (step3)
Only src/cooking-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/cooking-converter.html
+++ after/src/cooking-converter.html
@@ -184,5 +184,5 @@
             <div class="full" id="density-row" hidden>
               <label for="density">Grams per US cup</label>
-              <input id="density" type="text" inputmode="decimal" value="125" autocomplete="off" spellcheck="false" maxlength="40">
+              <input id="density" type="text" inputmode="decimal" value="125" autocomplete="off" spellcheck="false" maxlength="80">
               <p class="note">Ingredient weights are approximate. Do not use for medical, dietary, allergen or sodium-restricted dosing; check the product label.</p>
             </div>
@@ -341,7 +341,6 @@
     const OZ_G = 28.349523125;
     const LB_G = 453.59237;
-    // [LIMIT] Max characters accepted in the amount box and the density box.
+    // [LIMIT] Max characters accepted in the amount box and the density box (the spec names 80 for the amount; the density box uses the same limit).
     const MAX_AMOUNT_CHARS = 80;
-    const MAX_DENSITY_CHARS = 40;
     // [LIMIT] Auto precision shows 10 significant digits; fixed precision allows 0 to 10 decimal places.
     const AUTO_SIG_DIGITS = 10;
@@ -351,5 +350,4 @@
     const SCI_SMALL = 1e-6;
     const SCI_LARGE = 1e12;
-    // [DECISION] Named error texts for unit/mode mismatch (the spec gives only the ingredient-mode text).
     // [SEC:unit-tables]
     /** Volume units in display order, grouped as US customary, metric, Australian and UK/Imperial. */
@@ -409,4 +407,5 @@
       densityZero: "Enter grams per US cup greater than zero.",
       densityNaN: "Enter a valid grams-per-US-cup number greater than zero.",
+      // [DECISION] Volume and weight mode mismatch texts are builder wording; the spec gives only the ingredient-mode text.
       needTwoVolume: "In Volume ↔ Volume mode, choose two volume units.",
       needTwoWeight: "In Weight ↔ Weight mode, choose two weight units.",
@@ -452,5 +451,5 @@
       }
       if (!body) return { ok: false, error: MSG.badNumber };
-      const mixed = /^([0-9]+)[ -]+([0-9]+)\s*\/\s*([0-9]+)$/.exec(body);
+      const mixed = /^([0-9]+)[ -]([0-9]+)\s*\/\s*([0-9]+)$/.exec(body);
       const frac = /^([0-9]+)\s*\/\s*([0-9]+)$/.exec(body);
       const plain = /^([0-9]+(\.[0-9]*)?|\.[0-9]+)([eE][+-]?[0-9]+)?$/.exec(body);
@@ -485,5 +484,5 @@
     /**
      * Parse the grams-per-US-cup density box.
-     * @param {string} raw - text from the density box (up to MAX_DENSITY_CHARS characters).
+     * @param {string} raw - text from the density box (up to MAX_AMOUNT_CHARS characters).
      * @returns {{ok:boolean,value?:number,error?:string}} Returns {ok:false,error} on bad input (never throws, never NaN).
      * EDGE: blank, zero, negative, non-numeric, non-finite, too long.
@@ -494,5 +493,5 @@
       const text = raw.trim();
       if (!text) return { ok: false, error: MSG.densityZero };
-      if (text.length > MAX_DENSITY_CHARS) return { ok: false, error: MSG.densityNaN };
+      if (text.length > MAX_AMOUNT_CHARS) return { ok: false, error: MSG.densityNaN };
       const num = /^[+-]?([0-9]+(\.[0-9]*)?|\.[0-9]+)([eE][+-]?[0-9]+)?$/.exec(text);
       if (!num) return { ok: false, error: MSG.densityNaN };
```
