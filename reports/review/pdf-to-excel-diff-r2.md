# pdf-to-excel source diff (r2)
Only src/pdf-to-excel.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-to-excel.html
+++ after/src/pdf-to-excel.html
@@ -497,4 +497,6 @@
       maxTables: 60,              // tables kept in one run
       maxItemsPerPage: 50000,     // text items kept per page (memory bound for hostile PDFs)
+      maxCharsPerItem: 20000,     // characters read from one raw text item
+      maxCharsPerPage: 2000000,   // characters kept per page across all items
       scanMinChars: 4,          // page with fewer text chars and no table looks like a scan
       pdfRefuseBytes: 250 * 1024 * 1024 // refuse a PDF above 250 MB
@@ -542,4 +544,5 @@
       tablesCapped: (cap) => "Only the first " + cap + " tables were kept (cap " + cap + " tables).",
       colsCapped: (cap) => "A table had more than " + cap + " columns; columns were capped at " + cap + ".",
+      textCapped: () => "A page had more text than the page limit allows; extra text was skipped.",
       rowsCapped: (rows) => "A table had more than " + rows + " rows; rows were capped at " + rows + ".",
       scanLabelOne: (p) => "Page " + p,
@@ -665,12 +668,17 @@
     function normalizeItems(rawItems) {
       const out = [];
+      let chars = 0;
+      const full = () => out.length >= LIMITS.maxItemsPerPage || chars >= LIMITS.maxCharsPerPage;
       for (const raw of rawItems || []) {
-        if (out.length >= LIMITS.maxItemsPerPage) break; // [LIMIT] S2-1: bound items kept per page
+        if (full()) { out.truncated = true; break; } // [LIMIT] S2-1/Q5-1: bound items and characters per page
         if (!raw || typeof raw.str !== "string") continue;
-        const t = Array.isArray(raw.transform) ? raw.transform : [12, 0, 0, 12, 0, 0];
+        const t =Array.isArray(raw.transform) ? raw.transform : [12, 0, 0, 12, 0, 0];
         const size = Math.hypot(t[2], t[3]) || raw.height || Math.hypot(t[0], t[1]) || 10;
         const fontSize = Math.round(size * 10) / 10 || 10;
-        let str = raw.str.replace(/\r?\n/g, " ");
+        let rawStr = raw.str;
+        if (rawStr.length > LIMITS.maxCharsPerItem) { rawStr = rawStr.slice(0, LIMITS.maxCharsPerItem); out.truncated = true; }
+        let str = rawStr.replace(/\r?\n/g, " ");
         if (!str.trim()) continue;
+        chars += str.length;
         const x = Number(t[4]) || 0;
         const y = Number(t[5]) || 0;
@@ -682,4 +690,5 @@
           let found = 0;
           while ((m = re.exec(str)) !== null) {
+            if (out.length >= LIMITS.maxItemsPerPage) { out.truncated = true; break; } // [LIMIT] Q5-1: inner-loop cap
             const token = m[0];
             if (!token.trim()) continue;
@@ -693,5 +702,5 @@
             });
           }
-          if (found > 1) continue;
+          if (found > 1 || out.truncated && out.length >= LIMITS.maxItemsPerPage) continue;
           str = str.replace(/[\t ]+/g, " ").trim();
           out.push({ str: str, x: x, y: y, width: width, fontSize: fontSize });
@@ -1583,4 +1592,5 @@
 
       const collected = [];
+      let textTruncated = false;
       let cancelled = false;
       for (let i = 0; i < pages.length; i++) {
@@ -1592,5 +1602,7 @@
           const content = await page.getTextContent();
           if (seq !== state.extractionSeq) return;
-          collected.push({ pageNumber: pageNumber, items: normalizeItems(content.items) });
+          const normItems = normalizeItems(content.items);
+          if (normItems.truncated) textTruncated = true;
+          collected.push({ pageNumber: pageNumber, items: normItems });
         } catch (err) {
           if (seq !== state.extractionSeq) return;
@@ -1626,4 +1638,5 @@
       const warnings = [];
       if (parsed.warning) warnings.push(parsed.warning);
+      if (textTruncated) warnings.push(MSG.textCapped());
       if (result.tablesTruncated) warnings.push(MSG.tablesCapped(LIMITS.maxTables));
       if (state.tables.some((t) => t.truncatedCols)) warnings.push(MSG.colsCapped(LIMITS.maxCols));
```
