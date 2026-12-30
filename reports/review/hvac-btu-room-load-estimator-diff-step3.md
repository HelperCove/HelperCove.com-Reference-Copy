# hvac-btu-room-load-estimator source diff (step3)
Only src/hvac-btu-room-load-estimator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/hvac-btu-room-load-estimator.html
+++ after/src/hvac-btu-room-load-estimator.html
@@ -294,5 +294,9 @@
       reset: "Defaults loaded.",
       unitsChanged: "Units changed. Check the values, then press Calculate.",
-      ready: "Estimate ready."
+      ready: "Estimate ready.",
+      overSize: "Over 60,000 BTU/h: plan for more than one unit and ask an HVAC professional.",
+      overSizeShort: "over 60,000 BTU/h (more than one unit)",
+      fixFields: "Check the fields marked in red.",
+      copyNoResult: "Fix the fields marked in red, then copy the summary."
     };
     // [SEC:constants]
@@ -519,5 +523,5 @@
       var tonsText = formatNumber(round2(r.tons), 2) + " ton" + (round2(r.tons) === 1 ? "" : "s");
       var sizeText = r.over
-        ? "Over 60,000 BTU/h: plan for more than one unit and ask an HVAC professional."
+        ? MSG.overSize
         : formatNumber(r.suggested, 0) + " BTU/h";
       var kwText = formatNumber(round2(r.kw), 2) + " kW";
@@ -534,5 +538,5 @@
         formula,
         "Cooling load: " + btuText + " (" + tonsText + ")",
-        "Suggested standard AC size: " + (r.over ? "over 60,000 BTU/h (more than one unit)" : formatNumber(r.suggested, 0) + " BTU/h"),
+        "Suggested standard AC size: " + (r.over ? MSG.overSizeShort : formatNumber(r.suggested, 0) + " BTU/h"),
         "Heating estimate: " + kwText,
         DISCLAIMER
@@ -640,5 +644,5 @@
         lastResult = null;
         renderErrors(r.errors);
-        setStatus("Check the fields marked in red.", "err");
+        setStatus(MSG.fixFields, "err");
         return null;
       }
@@ -732,5 +736,5 @@
      */
     function copySummary() {
-      if (!lastResult) { setStatus("Fix the fields marked in red, then copy the summary.", "err"); return; }
+      if (!lastResult) { setStatus(MSG.copyNoResult, "err"); return; }
       var text = formatResult(lastResult).summary;
       function manual() {
```
