# line-break-fixer source diff (step3)
Only src/line-break-fixer.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/line-break-fixer.html
+++ after/src/line-break-fixer.html
@@ -396,4 +396,17 @@
     // [SEC:compute-block]
     /**
+     * Remove trailing spaces and tabs with one linear reverse scan.
+     * @param {string} line - one raw line.
+     * @returns {string} the line without trailing spaces or tabs.
+     * EDGE: empty and all-blank lines return "".
+     * WHY: An unanchored /[ \t]+$/ regex is slow on long space runs (S2-1).
+     */
+    function trimLineEnd(line) {
+      let end = line.length;
+      while (end > 0 && (line.charCodeAt(end - 1) === 32 || line.charCodeAt(end - 1) === 9)) end--;
+      return line.slice(0, end);
+    }
+
+    /**
      * Process one paragraph block: join plain runs, keep protected lines, rejoin list continuations.
      * @param {string} block - one block without blank lines.
@@ -409,5 +422,5 @@
       let plainRun = [];
       for (let i = 0; i < rawLines.length; i++) {
-        const raw = rawLines[i].replace(/[ \t]+$/, "");
+        const raw = trimLineEnd(rawLines[i]);
         const trimmed = raw.trim();
         if (!trimmed) continue;
@@ -423,5 +436,5 @@
             let j = i + 1;
             while (j < rawLines.length) {
-              const nextRaw = rawLines[j].replace(/[ \t]+$/, "");
+              const nextRaw = trimLineEnd(rawLines[j]);
               const nextTrimmed = nextRaw.trim();
               if (!nextTrimmed) break;
```
