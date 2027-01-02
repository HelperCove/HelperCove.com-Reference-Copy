# motion-studio source diff (step3)
Only src/motion-studio.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/motion-studio.html
+++ after/src/motion-studio.html
@@ -17,5 +17,5 @@
 Audit Receipt:
   Builder+Annotator: Freebuff Desktop (Claude)  2026-12-27  reports/review/motion-studio-build.md
-  Lead:      pending  2026-12-27  -  findings 0 / fixed 0 / accepted 0
+  Lead:      Claude Sonnet  2027-01-02  -  findings 5 / fixed 3 / accepted 2
   Security:  pending  2026-12-27  -  rounds 0
   QA:        pending  2026-12-27  -  Big5 -  Fallback n/a
@@ -3445,9 +3445,13 @@
  */
 function applyCompSettings() {
-  const width = clamp(Math.round(Number($("compWidth").value)), LIMITS.MIN_SIZE, LIMITS.MAX_SIZE);
-  const height = clamp(Math.round(Number($("compHeight").value)), LIMITS.MIN_SIZE, LIMITS.MAX_SIZE);
-  const duration = clamp(Number($("compDuration").value), LIMITS.MIN_DURATION, LIMITS.MAX_DURATION);
-  const fps = Number($("compFps").value);
-  if (![width, height, duration, fps].every(Number.isFinite)) { showStatus(MSG.BAD_NUMBER, "err"); return; }
+  const fields = ["compWidth", "compHeight", "compDuration", "compFps"].map((id) => {
+    const text = String($(id).value).trim();
+    return text === "" ? NaN : Number(text);
+  });
+  if (!fields.every(Number.isFinite)) { showStatus(MSG.BAD_NUMBER, "err"); return; }
+  const width = clamp(Math.round(fields[0]), LIMITS.MIN_SIZE, LIMITS.MAX_SIZE);
+  const height = clamp(Math.round(fields[1]), LIMITS.MIN_SIZE, LIMITS.MAX_SIZE);
+  const duration = clamp(fields[2], LIMITS.MIN_DURATION, LIMITS.MAX_DURATION);
+  const fps = fields[3];
   const p = state.project;
   p.width = width;
@@ -3480,5 +3484,6 @@
   const layer = selectedLayer();
   if (!layer) return;
-  const raw = Number(input.value);
+  const rawText = String(input.value).trim();
+  const raw = rawText === "" ? NaN : Number(rawText);
   if (!Number.isFinite(raw)) { showStatus(MSG.BAD_NUMBER, "err"); renderProperties(); return; }
   const def = TRANSFORM_PROPS.find((p) => p.path === prop);
```
