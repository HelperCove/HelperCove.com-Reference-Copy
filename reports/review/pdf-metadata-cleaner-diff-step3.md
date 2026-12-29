# pdf-metadata-cleaner source diff (step3)
Only src/pdf-metadata-cleaner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-metadata-cleaner.html
+++ after/src/pdf-metadata-cleaner.html
@@ -290,5 +290,5 @@
     // [DECISION] no file-size cap (owner rule 2026-12-24); LIMITS only stop runaway parse loops, never a normal PDF.
     // [DECISION] rank 90 label in the plan is "EXIF / Metadata Viewer & Remover"; the live tool is PDF-only, so the page name follows the live tool ("PDF Metadata Viewer & Remover").
-    var LIMITS = { refChain: 32, pageDepth: 64, xrefSections: 64, objStmObjects: 200000, dictDepth: 64, pages: 1000000, xmpBytes: 4000000, parseSteps: 4000000 };
+    var LIMITS = { refChain: 32, pageDepth: 64, xrefSections: 64, objStmObjects: 200000, dictDepth: 64, pages: 1000000, xmpBytes: 4000000, parseSteps: 4000000, inflateBytes: 256000000, maxObjNum: 10000000 };
     /* All user-facing text, one object so reviewers see every message together (doc 01 rule 8). */
     var MSG = {
@@ -1121,6 +1121,25 @@
           var ds = new DecompressionStream(formats[i]);
           var stream = new Blob([bytes]).stream().pipeThrough(ds);
-          var buf = await new Response(stream).arrayBuffer();
-          return { ok: true, bytes: new Uint8Array(buf) };
+          // [LIMIT] decoded output is read in chunks and cancelled past LIMITS.inflateBytes (deflate bomb guard).
+          var reader = stream.getReader();
+          var parts = [];
+          var total = 0;
+          var tooBig = false;
+          try {
+            for (;;) {
+              var step = await reader.read();
+              if (step.done) break;
+              total += step.value.length;
+              if (total > LIMITS.inflateBytes) { tooBig = true; break; }
+              parts.push(step.value);
+            }
+          } finally {
+            if (tooBig) { try { await reader.cancel(); } catch (cancelError) { /* ignore */ } }
+          }
+          if (tooBig) return { ok: false };
+          var joined = new Uint8Array(total);
+          var pos = 0;
+          parts.forEach(function (part) { joined.set(part, pos); pos += part.length; });
+          return { ok: true, bytes: joined };
         } catch (error) { /* try the next format */ }
       }
@@ -1289,5 +1308,10 @@
         var stm = trailerNode.v.get("XRefStm");
         var hybrid = stm && stm.t === "num" ? stm.v : null;
-        if (hybrid !== null) await readXrefSection(doc, hybrid);
+        // [LIMIT] hybrid /XRefStm sections share one visited set and the LIMITS.xrefSections budget (no self-reference or cycle recursion).
+        if (!doc.hybridSeen) doc.hybridSeen = new Set();
+        if (hybrid !== null && hybrid !== offset && !doc.hybridSeen.has(hybrid) && doc.hybridSeen.size < LIMITS.xrefSections) {
+          doc.hybridSeen.add(hybrid);
+          await readXrefSection(doc, hybrid);
+        }
         return { trailer: trailerNode.v, prev: prev && prev.t === "num" ? prev.v : null };
       }
@@ -1788,4 +1812,6 @@
         var num = stack.pop();
         if (seen.has(num) || drop.has(num)) continue;
+        // [LIMIT] object numbers above LIMITS.maxObjNum are ignored so the output xref stays small.
+        if (!(num >= 0 && num <= LIMITS.maxObjNum)) continue;
         var entry = doc.xref.get(num);
         if (!entry || (entry.type !== 1 && entry.type !== 2)) continue;
@@ -1813,5 +1839,5 @@
     async function buildCleanedPdf(doc) {
       var rootRef = doc.rootRef;
-      if (!rootRef || rootRef.t !== "ref") throw pdfError("invalid");
+      if (!rootRef || rootRef.t !== "ref" || !(rootRef.n >= 0 && rootRef.n <= LIMITS.maxObjNum)) throw pdfError("invalid");
       var drop = new Set();
       var infoNode = doc.trailer.get("Info");
```
